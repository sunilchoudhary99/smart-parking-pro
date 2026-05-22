const Booking =
  require("../models/Booking");

const Slot =
  require("../models/Slot");

const Parking =
  require("../models/Parking");

const generateQR =
  require("../utils/qr");


// ======================================
// BOOK SLOT
// ======================================

exports.bookSlot = async (

  req,

  res

) => {

  try {

    const {

      userId,

      parkingId,

      slotId

    } = req.body;

    // FIND SLOT

    const slot =
      await Slot.findById(
        slotId
      );

    if (!slot) {

      return res.status(404).json({

        message:
          "Slot not found"
      });
    }

    // CHECK OCCUPIED

    if (slot.isOccupied) {

      return res.status(400).json({

        message:
          "Slot already booked"
      });
    }

    // UPDATE SLOT

    slot.isOccupied = true;

    await slot.save();

    // GENERATE QR

    const qrCode =
      await generateQR(
        slotId
      );

    // CREATE BOOKING

    const booking =
      await Booking.create({

        userId,

        parkingId,

        slotId,

        amount: 100,

        qrCode,

        paymentStatus:
          "Paid"
      });

    // LIVE SOCKET EVENT

    req.io.emit(

      "slotBooked",

      {

        slotId,

        bookingId:
          booking._id
      }
    );

    // RESPONSE

    res.status(201).json({

      success: true,

      message:
        "Slot booked successfully",

      booking
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// ======================================
// GET ALL BOOKINGS
// ======================================

exports.getBookings = async (

  req,

  res

) => {

  try {

    const bookings =
      await Booking.find()

      .populate(

        "userId",

        "name email"
      )

      .populate(

        "slotId",

        "slotNumber"
      )

      .populate(

        "parkingId",

        "parkingName city"
      )

      .sort({

        createdAt: -1
      });

    res.status(200).json(
      bookings
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// ======================================
// GET OWNER BOOKINGS
// ======================================

exports.getMyBookings = async (

  req,

  res

) => {

  try {

    // FIND OWNER PARKING

    const parking =
      await Parking.find({

        ownerId:
          req.user.id
      });

    // GET PARKING IDS

    const parkingIds =
      parking.map(

        (item) => item._id
      );

    // FIND BOOKINGS

    const bookings =
      await Booking.find({

        parkingId: {

          $in: parkingIds
        }
      })

      .populate(

        "userId",

        "name email"
      )

      .populate(

        "slotId",

        "slotNumber"
      )

      .populate(

        "parkingId",

        "parkingName city"
      )

      .sort({

        createdAt: -1
      });

    // RESPONSE

    res.status(200).json(
      bookings
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};