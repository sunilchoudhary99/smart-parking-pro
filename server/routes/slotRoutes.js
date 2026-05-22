const express =
  require("express");

const router =
  express.Router();


// MIDDLEWARE

const auth =
  require("../middleware/auth");

const owner =
  require("../middleware/owner");


// CONTROLLERS

const {

  addSlot,

  getSlots,

  getMySlots

} = require(

  "../controllers/slotController"
);


// OWNER SLOTS

router.get(

  "/my",

  auth,

  owner,

  getMySlots
);


// ADD SLOT

router.post(

  "/",

  auth,

  owner,

  addSlot
);


// ALL SLOTS

router.get(

  "/",

  getSlots
);

module.exports = router;