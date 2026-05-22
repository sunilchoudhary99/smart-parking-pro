const express =
  require("express");

const router =
  express.Router();

const auth =
  require("../middleware/auth");

const admin =
  require("../middleware/admin");

const {

  dashboard

} = require(

  "../controllers/adminController"
);


// ADMIN DASHBOARD

router.get(

  "/dashboard",

  auth,

  admin,

  dashboard
);

module.exports = router;