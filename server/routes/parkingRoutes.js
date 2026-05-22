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

  addParking,

  getParking,

  getMyParking

} = require(

  "../controllers/parkingController"
);



// ============================
// OWNER ONLY ROUTES
// ============================


// GET OWNER PARKING

router.get(

  "/my",

  auth,

  owner,

  getMyParking
);


// ADD PARKING

router.post(

  "/",

  auth,

  owner,

  addParking
);



// ============================
// PUBLIC ROUTES
// ============================


// GET ALL PARKING

router.get(

  "/",

  getParking
);


module.exports = router;