import React, {

  useEffect,

  useState

} from "react";

import axios from "axios";

import {
  motion
} from "framer-motion";

import {

  ParkingCircle,

  CalendarCheck,

  IndianRupee,

  CarFront,

  TrendingUp,

  Users

} from "lucide-react";

function OwnerDashboard() {

  const [parking, setParking] =
    useState([]);

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // USER

  const user = JSON.parse(

    localStorage.getItem("user")
  );

  // FETCH DATA

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      setLoading(true);

      // TOKEN

      const token =
        localStorage.getItem(
          "token"
        );

      // OWNER PARKING ONLY

      const parkingRes =
        await axios.get(

          "http://localhost:5000/api/parking/my",

          {

            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        );

      // OWNER BOOKINGS ONLY

      const bookingRes =
        await axios.get(

          "http://localhost:5000/api/bookings/my",

          {

            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        );

      // SAVE DATA

      setParking(
        parkingRes.data
      );

      setBookings(
        bookingRes.data
      );

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data
          ?.message ||

        "Failed to load dashboard"
      );

    } finally {

      setLoading(false);
    }
  };

  // TOTAL REVENUE

  const totalRevenue =

    bookings.reduce(

      (acc, item) =>

        acc + item.amount,

      0
    );

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* TOP */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">

              Welcome,
              {user?.name}

            </h1>

            <p className="mt-3 text-indigo-100 text-lg">

              Manage your parking business easily

            </p>

          </div>

          <div className="bg-white/20 p-5 rounded-3xl mt-5 md:mt-0">

            <TrendingUp size={50} />

          </div>

        </div>

      </div>

      {/* LOADING */}

      {
        loading ? (

          <div className="flex justify-center items-center h-64">

            <div className="text-center">

              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>

              <p className="mt-4 text-gray-600 text-lg">

                Loading Dashboard...

              </p>

            </div>

          </div>

        ) : (

          <>

            {/* CARDS */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

              {/* TOTAL PARKING */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Total Parking

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      {
                        parking.length
                      }

                    </h1>

                  </div>

                  <div className="bg-blue-100 p-4 rounded-2xl">

                    <ParkingCircle

                      size={35}

                      className="text-blue-600"
                    />

                  </div>

                </div>

              </motion.div>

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

                  <div className="bg-green-100 p-4 rounded-2xl">

                    <CalendarCheck

                      size={35}

                      className="text-green-600"
                    />

                  </div>

                </div>

              </motion.div>

              {/* REVENUE */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Total Revenue

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      ₹
                      {
                        totalRevenue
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

                      Active Slots

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      {
                        bookings.length
                      }

                    </h1>

                  </div>

                  <div className="bg-yellow-100 p-4 rounded-2xl">

                    <CarFront

                      size={35}

                      className="text-yellow-600"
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

                    <Users

                      size={70}

                      className="mx-auto text-gray-400"
                    />

                    <h2 className="text-3xl font-bold text-gray-700 mt-4">

                      No Bookings Yet

                    </h2>

                    <p className="text-gray-500 mt-2">

                      Booking activity will appear here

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

                            <div className="bg-indigo-100 p-4 rounded-2xl">

                              <CarFront

                                size={35}

                                className="text-indigo-600"
                              />

                            </div>

                            <div>

                              <h2 className="text-xl font-bold">

                                Booking:
                                {
                                  booking._id
                                  .slice(0, 10)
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

                          <div className="mt-4 md:mt-0">

                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">

                              Active

                            </span>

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

export default OwnerDashboard;