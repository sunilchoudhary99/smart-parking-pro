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

  bookSlot,

  getBookings,

  getMyBookings

} = require(

  "../controllers/bookingController"
);


// ======================================
// OWNER BOOKINGS
// ======================================

router.get(

  "/my",

  auth,

  owner,

  getMyBookings
);


// ======================================
// BOOK SLOT
// ======================================

router.post(

  "/",

  auth,

  bookSlot
);


// ======================================
// ALL BOOKINGS
// ======================================

router.get(

  "/",

  getBookings
);


module.exports = router;