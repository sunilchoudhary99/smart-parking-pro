module.exports = (

  req,

  res,

  next

) => {

  // CHECK ROLE

  if (

    req.user.role !== "owner"

  ) {

    return res.status(403).json({

      message:
        "Owner access only"

    });
  }

  // ACCESS ALLOWED

  next();
};