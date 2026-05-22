const mongoose =
  require("mongoose");

const bookingSchema =
  new mongoose.Schema({

    userId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "User"
    },

    parkingId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Parking"
    },

    slotId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Slot"
    },

    qrCode: String,

    amount: Number,

    paymentStatus: {

      type: String,

      default: "Paid"
    }

  },

  {

    timestamps: true
  });

module.exports =
  mongoose.model(

    "Booking",

    bookingSchema
  );