const Parking =
  require("../models/Parking");

const Slot =
  require("../models/Slot");


// ===================================
// ADD PARKING
// ===================================

exports.addParking = async (

  req,

  res

) => {

  try {

    const {

      parkingName,

      address,

      city,

      totalSlots,

      pricePerHour

    } = req.body;

    // CREATE PARKING

    const parking =
      await Parking.create({

        ownerId:
          req.user.id,

        parkingName,

        address,

        city,

        totalSlots,

        pricePerHour
      });

    // AUTO CREATE SLOTS

    const slots = [];

    for (

      let i = 1;

      i <= totalSlots;

      i++

    ) {

      slots.push({

        slotNumber:
          `SLOT-${i}`,

        parkingId:
          parking._id
      });
    }

    // SAVE SLOTS

    await Slot.insertMany(
      slots
    );

    // RESPONSE

    res.status(201).json({

      success: true,

      message:
        "Parking added successfully",

      parking
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// ===================================
// GET ALL PARKING
// USER CAN SEE ALL
// ===================================

exports.getParking = async (

  req,

  res

) => {

  try {

    const keyword =

      req.query.city

      ? {

          city: {

            $regex:
              req.query.city,

            $options: "i"
          }
        }

      : {};

    const parking =
      await Parking.find(
        keyword
      )

      .populate(

        "ownerId",

        "name email"
      )

      .sort({

        createdAt: -1
      });

    res.status(200).json(
      parking
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};


// ===================================
// GET OWNER PARKING
// ===================================

exports.getMyParking = async (

  req,

  res

) => {

  try {

    const parking =
      await Parking.find({

        ownerId:
          req.user.id
      })

      .sort({

        createdAt: -1
      });

    res.status(200).json(
      parking
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        err.message
    });
  }
};