import React, {
  useState
} from "react";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

import {
  motion
} from "framer-motion";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  CarFront
} from "lucide-react";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [form, setForm] =
    useState({

      email: "",
      password: ""

    });

  // HANDLE INPUT

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value

    });
  };

  // LOGIN

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/login",

        form
      );

      // SAVE TOKEN

      localStorage.setItem(

        "token",

        res.data.token
      );

      // SAVE USER

      localStorage.setItem(

        "user",

        JSON.stringify(
          res.data.user
        )
      );

      alert("Login Successful");

      // ROLE BASED LOGIN

      if (

        res.data.user.role ===
        "owner"

      ) {

        navigate(
          "/owner/dashboard"
        );

      } else {

        navigate(
          "/user/dashboard"
        );
      }

    } catch (err) {

      console.log(err);

      alert(

        err.response?.data?.message ||

        "Login Failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-4">

      <motion.form

        onSubmit={handleSubmit}

        initial={{
          opacity: 0,
          y: 40
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 0.5
        }}

        className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-8"
      >

        {/* LOGO */}

        <div className="flex justify-center mb-6">

          <div className="bg-white p-4 rounded-2xl shadow-lg">

            <CarFront
              size={40}
              className="text-blue-600"
            />

          </div>

        </div>

        {/* TITLE */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">

            Smart Parking

          </h1>

          <p className="text-gray-200 mt-2">

            Login to continue

          </p>

        </div>

        {/* EMAIL */}

        <div className="relative mb-5">

          <Mail
            className="absolute left-4 top-4 text-gray-300"
            size={20}
          />

          <input

            type="email"

            name="email"

            placeholder="Enter Email"

            onChange={handleChange}

            className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-200 pl-12 pr-4 py-4 rounded-2xl outline-none"
          />

        </div>

        {/* PASSWORD */}

        <div className="relative mb-6">

          <Lock
            className="absolute left-4 top-4 text-gray-300"
            size={20}
          />

          <input

            type={
              showPassword
                ? "text"
                : "password"
            }

            name="password"

            placeholder="Enter Password"

            onChange={handleChange}

            className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-200 pl-12 pr-14 py-4 rounded-2xl outline-none"
          />

          <button

            type="button"

            onClick={() =>

              setShowPassword(
                !showPassword
              )
            }

            className="absolute right-4 top-4 text-gray-300"
          >

            {
              showPassword

              ? <EyeOff size={20} />

              : <Eye size={20} />
            }

          </button>

        </div>

        {/* BUTTON */}

        <motion.button

          whileHover={{
            scale: 1.03
          }}

          whileTap={{
            scale: 0.96
          }}

          type="submit"

          className="w-full bg-white text-blue-700 font-bold py-4 rounded-2xl shadow-lg hover:bg-gray-100 transition-all"
        >

          Login

        </motion.button>

        {/* FOOTER */}

        <p className="text-center text-gray-200 text-sm mt-6">

          Don’t have an account?

          <span

            onClick={() =>
              navigate("/register")
            }

            className="font-bold text-white cursor-pointer ml-1"
          >

            Register

          </span>

        </p>

      </motion.form>

    </div>
  );
}

export default Login;