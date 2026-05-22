const jwt = require("jsonwebtoken");

module.exports = (

  req,

  res,

  next

) => {

  try {

    const token =

      req.headers.authorization;

    if (!token) {

      return res.status(401).json({

        message: "No token provided"
      });
    }

    // REMOVE Bearer

    const actualToken =
      token.startsWith("Bearer ")

      ? token.split(" ")[1]

      : token;

    // VERIFY

    const decoded = jwt.verify(

      actualToken,

      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (err) {

    console.log(err);

    res.status(401).json({

      message: "Invalid token"
    });
  }
};