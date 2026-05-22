const mongoose =
  require("mongoose");

const slotSchema =
  new mongoose.Schema({

    slotNumber: {

      type: String,

      required: true
    },

    parkingId: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Parking"
    },

    isOccupied: {

      type: Boolean,

      default: false
    }

  },

  {

    timestamps: true
  });

module.exports =
  mongoose.model(

    "Slot",

    slotSchema
  );