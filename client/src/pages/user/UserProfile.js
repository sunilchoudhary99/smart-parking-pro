import React from "react";

import {
  motion
} from "framer-motion";

import {

  User,

  Mail,

  Shield,

  Calendar

} from "lucide-react";

function UserProfile() {

  const user = JSON.parse(

    localStorage.getItem("user")
  );

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-white/20 p-4 rounded-3xl">

            <User size={45} />

          </div>

          <div>

            <h1 className="text-4xl font-bold">

              User Profile

            </h1>

            <p className="mt-2 text-blue-100 text-lg">

              Manage your account information

            </p>

          </div>

        </div>

      </div>

      {/* PROFILE CARD */}

      <motion.div

        initial={{
          opacity: 0,
          y: 30
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto"
      >

        {/* TOP */}

        <div className="flex flex-col md:flex-row items-center gap-6 mb-10">

          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white w-32 h-32 rounded-full flex items-center justify-center text-5xl font-bold shadow-xl">

            {
              user?.name
              ?.charAt(0)
              ?.toUpperCase()
            }

          </div>

          <div>

            <h2 className="text-4xl font-bold text-gray-800">

              {user?.name}

            </h2>

            <p className="text-gray-500 text-lg mt-2">

              Smart Parking User

            </p>

          </div>

        </div>

        {/* DETAILS */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* NAME */}

          <div className="border rounded-3xl p-6">

            <div className="flex items-center gap-4">

              <div className="bg-blue-100 p-4 rounded-2xl">

                <User
                  className="text-blue-600"
                />

              </div>

              <div>

                <p className="text-gray-500">

                  Full Name

                </p>

                <h3 className="text-2xl font-bold text-gray-800">

                  {user?.name}

                </h3>

              </div>

            </div>

          </div>

          {/* EMAIL */}

          <div className="border rounded-3xl p-6">

            <div className="flex items-center gap-4">

              <div className="bg-green-100 p-4 rounded-2xl">

                <Mail
                  className="text-green-600"
                />

              </div>

              <div>

                <p className="text-gray-500">

                  Email Address

                </p>

                <h3 className="text-xl font-bold text-gray-800">

                  {user?.email}

                </h3>

              </div>

            </div>

          </div>

          {/* ROLE */}

          <div className="border rounded-3xl p-6">

            <div className="flex items-center gap-4">

              <div className="bg-purple-100 p-4 rounded-2xl">

                <Shield
                  className="text-purple-600"
                />

              </div>

              <div>

                <p className="text-gray-500">

                  Account Role

                </p>

                <h3 className="text-2xl font-bold text-gray-800 capitalize">

                  {user?.role}

                </h3>

              </div>

            </div>

          </div>

          {/* JOIN */}

          <div className="border rounded-3xl p-6">

            <div className="flex items-center gap-4">

              <div className="bg-yellow-100 p-4 rounded-2xl">

                <Calendar
                  className="text-yellow-600"
                />

              </div>

              <div>

                <p className="text-gray-500">

                  Status

                </p>

                <h3 className="text-2xl font-bold text-green-600">

                  Active

                </h3>

              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default UserProfile;