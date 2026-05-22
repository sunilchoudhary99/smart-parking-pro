import React, {
  useState
} from "react";

import axios from "axios";

import {
  motion
} from "framer-motion";

import {

  ParkingCircle,

  MapPin,

  Building2,

  IndianRupee,

  Hash

} from "lucide-react";

function AddParking() {

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      parkingName: "",

      address: "",

      city: "",

      totalSlots: "",

      pricePerHour: ""

    });

  // HANDLE INPUT

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value

    });
  };

  // SUBMIT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      // TOKEN

      const token =
        localStorage.getItem(
          "token"
        );

      // API CALL

      const res =
        await axios.post(

          "http://localhost:5000/api/parking",

          form,

          {

            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        );

      // SUCCESS

      alert(
        res.data.message
      );

      // RESET FORM

      setForm({

        parkingName: "",

        address: "",

        city: "",

        totalSlots: "",

        pricePerHour: ""

      });

    } catch (err) {

      console.log(err);

      alert(

        err.response?.data
          ?.message ||

        "Failed to add parking"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-white/20 p-4 rounded-3xl">

            <ParkingCircle size={45} />

          </div>

          <div>

            <h1 className="text-4xl font-bold">

              Add Parking

            </h1>

            <p className="mt-2 text-indigo-100 text-lg">

              Add your parking location & slots

            </p>

          </div>

        </div>

      </div>

      {/* FORM */}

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

        className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* PARKING NAME */}

          <div>

            <label className="font-semibold text-gray-700 mb-2 block">

              Parking Name

            </label>

            <div className="relative">

              <Building2

                className="absolute left-4 top-4 text-gray-400"
              />

              <input

                type="text"

                name="parkingName"

                value={form.parkingName}

                onChange={handleChange}

                placeholder="Enter parking name"

                required

                className="w-full border border-gray-300 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

          </div>

          {/* CITY */}

          <div>

            <label className="font-semibold text-gray-700 mb-2 block">

              City

            </label>

            <div className="relative">

              <MapPin

                className="absolute left-4 top-4 text-gray-400"
              />

              <input

                type="text"

                name="city"

                value={form.city}

                onChange={handleChange}

                placeholder="Enter city"

                required

                className="w-full border border-gray-300 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

          </div>

          {/* ADDRESS */}

          <div className="md:col-span-2">

            <label className="font-semibold text-gray-700 mb-2 block">

              Address

            </label>

            <textarea

              name="address"

              value={form.address}

              onChange={handleChange}

              placeholder="Enter full address"

              rows="4"

              required

              className="w-full border border-gray-300 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* TOTAL SLOTS */}

          <div>

            <label className="font-semibold text-gray-700 mb-2 block">

              Total Slots

            </label>

            <div className="relative">

              <Hash

                className="absolute left-4 top-4 text-gray-400"
              />

              <input

                type="number"

                name="totalSlots"

                value={form.totalSlots}

                onChange={handleChange}

                placeholder="Enter total slots"

                required

                className="w-full border border-gray-300 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

          </div>

          {/* PRICE */}

          <div>

            <label className="font-semibold text-gray-700 mb-2 block">

              Price Per Hour

            </label>

            <div className="relative">

              <IndianRupee

                className="absolute left-4 top-4 text-gray-400"
              />

              <input

                type="number"

                name="pricePerHour"

                value={form.pricePerHour}

                onChange={handleChange}

                placeholder="Enter price"

                required

                className="w-full border border-gray-300 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

          </div>

        </div>

        {/* BUTTON */}

        <motion.button

          whileHover={{
            scale: 1.02
          }}

          whileTap={{
            scale: 0.96
          }}

          disabled={loading}

          type="submit"

          className="w-full mt-8 bg-gradient-to-r from-indigo-600 to-purple-700 hover:opacity-90 text-white py-4 rounded-2xl font-bold text-lg shadow-xl transition-all"
        >

          {
            loading

            ? "Adding Parking..."

            : "Add Parking"
          }

        </motion.button>

      </motion.form>

    </div>
  );
}

export default AddParking;