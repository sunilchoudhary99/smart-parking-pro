const Slot =
  require("../models/Slot");

const Parking =
  require("../models/Parking");


// ADD SLOT

exports.addSlot = async (

  req,

  res

) => {

  try {

    const {

      slotNumber,

      parkingId

    } = req.body;

    const slot =
      await Slot.create({

        slotNumber,

        parkingId
      });

    res.status(201).json({

      success: true,

      message:
        "Slot added successfully",

      slot
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// GET ALL SLOTS

exports.getSlots = async (

  req,

  res

) => {

  try {

    const slots =
      await Slot.find()

      .populate(

        "parkingId",

        "parkingName city address"
      )

      .sort({

        createdAt: -1
      });

    res.status(200).json(
      slots
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// GET OWNER SLOTS

exports.getMySlots = async (

  req,

  res

) => {

  try {

    // OWNER PARKING

    const parking =
      await Parking.find({

        ownerId:
          req.user.id
      });

    // IDS

    const parkingIds =
      parking.map(

        (item) => item._id
      );

    // OWNER SLOTS

    const slots =
      await Slot.find({

        parkingId: {

          $in: parkingIds
        }
      })

      .populate(

        "parkingId",

        "parkingName city"
      )

      .sort({

        createdAt: -1
      });

    res.status(200).json(
      slots
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};