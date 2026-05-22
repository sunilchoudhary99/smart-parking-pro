const User = require("../models/User");

const Booking = require("../models/Booking");

const Parking = require("../models/Parking");

const Slot = require("../models/Slot");


// ADMIN DASHBOARD

exports.dashboard = async (

  req,

  res

) => {

  try {

    // TOTAL USERS

    const totalUsers =

      await User.countDocuments({

        role: "user"
      });

    // TOTAL OWNERS

    const totalOwners =

      await User.countDocuments({

        role: "owner"
      });

    // TOTAL BOOKINGS

    const totalBookings =

      await Booking.countDocuments();

    // TOTAL PARKING

    const totalParking =

      await Parking.countDocuments();

    // TOTAL SLOTS

    const totalSlots =

      await Slot.countDocuments();

    // OCCUPIED SLOTS

    const occupiedSlots =

      await Slot.countDocuments({

        isOccupied: true
      });

    // AVAILABLE SLOTS

    const availableSlots =

      await Slot.countDocuments({

        isOccupied: false
      });

    // ALL BOOKINGS

    const bookings =
      await Booking.find();

    // TOTAL REVENUE

    const totalRevenue =

      bookings.reduce(

        (acc, item) =>

          acc + item.amount,

        0
      );

    // RESPONSE

    res.status(200).json({

      success: true,

      analytics: {

        totalUsers,

        totalOwners,

        totalBookings,

        totalParking,

        totalSlots,

        occupiedSlots,

        availableSlots,

        totalRevenue

      }
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message: err.message

    });
  }
};