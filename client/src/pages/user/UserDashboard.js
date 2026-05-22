import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  motion
} from "framer-motion";

import {

  CarFront,

  CalendarCheck,

  IndianRupee,

  User,

  Clock

} from "lucide-react";

function UserDashboard() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // USER

  const user = JSON.parse(

    localStorage.getItem("user")
  );

  // FETCH BOOKINGS

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    try {

      setLoading(true);

      const res = await axios.get(

        "http://localhost:5000/api/bookings"
      );

      // FILTER USER BOOKINGS

      const myBookings =

        res.data.filter(

          (booking) =>

            booking.userId?._id ===
            user?._id
        );

      setBookings(myBookings);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* TOP */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">

              Welcome,
              {user?.name}
            </h1>

            <p className="mt-3 text-blue-100 text-lg">

              Manage your parking bookings easily

            </p>

          </div>

          <div className="bg-white/20 p-5 rounded-3xl mt-5 md:mt-0">

            <User size={50} />

          </div>

        </div>

      </div>

      {/* LOADING */}

      {
        loading ? (

          <div className="flex justify-center items-center h-64">

            <div className="text-center">

              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>

              <p className="mt-4 text-gray-600 text-lg">

                Loading Dashboard...

              </p>

            </div>

          </div>

        ) : (

          <>

            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              {/* BOOKINGS */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Total Bookings

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      {
                        bookings.length
                      }

                    </h1>

                  </div>

                  <div className="bg-blue-100 p-4 rounded-2xl">

                    <CalendarCheck

                      size={35}

                      className="text-blue-600"
                    />

                  </div>

                </div>

              </motion.div>

              {/* ACTIVE */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Active Parking

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      {
                        bookings.length
                      }

                    </h1>

                  </div>

                  <div className="bg-green-100 p-4 rounded-2xl">

                    <CarFront

                      size={35}

                      className="text-green-600"
                    />

                  </div>

                </div>

              </motion.div>

              {/* SPENT */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Total Spent

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      ₹

                      {
                        bookings.reduce(

                          (acc, item) =>

                            acc +
                            item.amount,

                          0
                        )
                      }

                    </h1>

                  </div>

                  <div className="bg-purple-100 p-4 rounded-2xl">

                    <IndianRupee

                      size={35}

                      className="text-purple-600"
                    />

                  </div>

                </div>

              </motion.div>

            </div>

            {/* RECENT BOOKINGS */}

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold text-gray-800">

                  Recent Bookings

                </h2>

              </div>

              {
                bookings.length === 0 ? (

                  <div className="text-center py-16">

                    <CarFront

                      size={70}

                      className="mx-auto text-gray-400"
                    />

                    <h2 className="text-3xl font-bold text-gray-700 mt-4">

                      No Bookings Yet

                    </h2>

                    <p className="text-gray-500 mt-2">

                      Book parking slots to see history

                    </p>

                  </div>

                ) : (

                  <div className="space-y-5">

                    {
                      bookings.map((booking) => (

                        <motion.div

                          key={booking._id}

                          whileHover={{
                            scale: 1.01
                          }}

                          className="border rounded-3xl p-5 flex flex-col md:flex-row justify-between items-center"
                        >

                          <div className="flex items-center gap-5">

                            <div className="bg-blue-100 p-4 rounded-2xl">

                              <CarFront

                                size={35}

                                className="text-blue-600"
                              />

                            </div>

                            <div>

                              <h2 className="text-xl font-bold">

                                Booking ID:
                                {
                                  booking._id.slice(
                                    0,
                                    10
                                  )
                                }

                              </h2>

                              <p className="text-gray-500 mt-1">

                                Amount:
                                ₹
                                {
                                  booking.amount
                                }

                              </p>

                            </div>

                          </div>

                          <div className="flex items-center gap-2 text-green-600 font-semibold mt-4 md:mt-0">

                            <Clock size={18} />

                            Active

                          </div>

                        </motion.div>

                      ))
                    }

                  </div>

                )
              }

            </div>

          </>

        )
      }

    </div>
  );
}

export default UserDashboard;