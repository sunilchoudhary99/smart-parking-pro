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
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CarFront
} from "lucide-react";

function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [form, setForm] =
    useState({

      name: "",
      email: "",
      password: "",
      role: "user"

    });

  // HANDLE INPUT

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value

    });
  };

  // REGISTER

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://localhost:5000/api/auth/register",

        form
      );

      alert(
        "Registration Successful"
      );

      navigate("/login");

    } catch (err) {

      console.log(err);

      alert(

        err.response?.data?.message ||

        "Registration Failed"
      );
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 p-4">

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
              className="text-purple-600"
            />

          </div>

        </div>

        {/* TITLE */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">

            Create Account

          </h1>

          <p className="text-gray-200 mt-2">

            Join Smart Parking

          </p>

        </div>

        {/* NAME */}

        <div className="relative mb-5">

          <User
            className="absolute left-4 top-4 text-gray-300"
            size={20}
          />

          <input

            type="text"

            name="name"

            placeholder="Enter Name"

            onChange={handleChange}

            className="w-full bg-white/20 border border-white/20 text-white placeholder-gray-200 pl-12 pr-4 py-4 rounded-2xl outline-none"
          />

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

        <div className="relative mb-5">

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

        {/* ROLE */}

        <div className="mb-6">

          <select

            name="role"

            onChange={handleChange}

            className="w-full bg-white/20 border border-white/20 text-white py-4 px-4 rounded-2xl outline-none"
          >

            <option
              value="user"
              className="text-black"
            >

              User

            </option>

            <option
              value="owner"
              className="text-black"
            >

              Parking Owner

            </option>

          </select>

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

          className="w-full bg-white text-purple-700 font-bold py-4 rounded-2xl shadow-lg hover:bg-gray-100 transition-all"
        >

          Register

        </motion.button>

        {/* FOOTER */}

        <p className="text-center text-gray-200 text-sm mt-6">

          Already have an account?

          <span

            onClick={() =>
              navigate("/login")
            }

            className="font-bold text-white cursor-pointer ml-1"
          >

            Login

          </span>

        </p>

      </motion.form>

    </div>
  );
}

export default Register;