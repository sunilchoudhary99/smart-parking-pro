const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");


// REGISTER

exports.register = async (req, res) => {

  try {

    const {

      name,

      email,

      password,

      role

    } = req.body;

    // CHECK EMAIL

    const existingUser =

      await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({

        message:
          "Email already exists"

      });
    }

    // HASH PASSWORD

    const hashedPassword =

      await bcrypt.hash(
        password,
        10
      );

    // CREATE USER

    const user = await User.create({

      name,

      email,

      password:
        hashedPassword,

      role

    });

    res.status(201).json({

      success: true,

      message:
        "Registration Successful",

      user

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message: err.message

    });
  }
};


// LOGIN

exports.login = async (req, res) => {

  try {

    const {

      email,

      password

    } = req.body;

    // FIND USER

    const user =

      await User.findOne({ email });

    if (!user) {

      return res.status(400).json({

        message:
          "User not found"

      });
    }

    // CHECK PASSWORD

    const isMatch =

      await bcrypt.compare(

        password,

        user.password
      );

    if (!isMatch) {

      return res.status(400).json({

        message:
          "Invalid password"

      });
    }

    // GENERATE TOKEN

    const token = jwt.sign(

      {

        id: user._id,

        role: user.role

      },

      process.env.JWT_SECRET,

      {

        expiresIn: "7d"

      }
    );

    // RESPONSE

    res.status(200).json({

      success: true,

      message:
        "Login Successful",

      token,

      user

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      message: err.message

    });
  }
};