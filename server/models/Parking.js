const mongoose =
  require("mongoose");

const parkingSchema =
  new mongoose.Schema({

    ownerId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true
    },

    parkingName: {

      type: String,

      required: true
    },

    address: {

      type: String,

      required: true
    },

    city: {

      type: String,

      required: true
    },

    totalSlots: {

      type: Number,

      required: true
    },

    pricePerHour: {

      type: Number,

      required: true
    }

  },

  {

    timestamps: true
  });

module.exports =
  mongoose.model(

    "Parking",

    parkingSchema
  );