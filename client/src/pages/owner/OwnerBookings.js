import React, {

  useEffect,

  useState

} from "react";

import axios from "axios";

import {
  motion
} from "framer-motion";

import {

  CalendarCheck,

  IndianRupee,

  QrCode,

  CarFront,

  Clock,

  CheckCircle,

  RefreshCw,

  Users

} from "lucide-react";

function OwnerBookings() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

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

      setBookings(res.data);

    } catch (err) {

      console.log(err);

      alert("Failed to load bookings");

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

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold flex items-center gap-3">

              <CalendarCheck size={40} />

              Owner Bookings

            </h1>

            <p className="mt-3 text-indigo-100 text-lg">

              View all customer parking bookings

            </p>

          </div>

          {/* REFRESH */}

          <button

            onClick={fetchBookings}

            className="flex items-center gap-2 bg-white text-indigo-700 px-5 py-3 rounded-2xl font-semibold shadow-lg mt-5 md:mt-0 hover:bg-gray-100 transition-all"
          >

            <RefreshCw size={20} />

            Refresh

          </button>

        </div>

      </div>

      {/* LOADING */}

      {
        loading ? (

          <div className="flex justify-center items-center h-64">

            <div className="text-center">

              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>

              <p className="mt-4 text-gray-600 text-lg">

                Loading Bookings...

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

              {/* USERS */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Customers

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      {
                        bookings.length
                      }

                    </h1>

                  </div>

                  <div className="bg-green-100 p-4 rounded-2xl">

                    <Users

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

                      Revenue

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

            </div>

            {/* EMPTY */}

            {
              bookings.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

                  <CarFront

                    size={70}

                    className="mx-auto text-gray-400"
                  />

                  <h2 className="text-3xl font-bold text-gray-700 mt-5">

                    No Bookings Found

                  </h2>

                  <p className="text-gray-500 mt-2">

                    Customer bookings will appear here

                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                  {
                    bookings.map((booking) => (

                      <motion.div

                        key={booking._id}

                        whileHover={{
                          scale: 1.03
                        }}

                        className="bg-white rounded-3xl shadow-xl overflow-hidden"
                      >

                        {/* TOP */}

                        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-5 text-white">

                          <div className="flex justify-between items-center">

                            <div>

                              <h2 className="text-2xl font-bold">

                                Booking

                              </h2>

                              <p className="text-indigo-100 text-sm mt-1">

                                ID:
                                {
                                  booking._id
                                  ?.slice(0, 10)
                                }

                              </p>

                            </div>

                            <div className="bg-white/20 p-3 rounded-2xl">

                              <QrCode size={32} />

                            </div>

                          </div>

                        </div>

                        {/* BODY */}

                        <div className="p-6">

                          {/* USER */}

                          <div className="flex items-center gap-3 mb-5">

                            <div className="bg-blue-100 p-3 rounded-2xl">

                              <Users

                                size={24}

                                className="text-blue-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Customer

                              </p>

                              <h3 className="text-xl font-bold text-gray-800">

                                {
                                  booking.userId
                                  ?.name
                                }

                              </h3>

                            </div>

                          </div>

                          {/* SLOT */}

                          <div className="flex items-center gap-3 mb-5">

                            <div className="bg-green-100 p-3 rounded-2xl">

                              <CarFront

                                size={24}

                                className="text-green-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Slot

                              </p>

                              <h3 className="text-xl font-bold text-gray-800">

                                Slot
                                {
                                  booking.slotId
                                  ?.slotNumber
                                }

                              </h3>

                            </div>

                          </div>

                          {/* AMOUNT */}

                          <div className="flex items-center gap-3 mb-5">

                            <div className="bg-purple-100 p-3 rounded-2xl">

                              <IndianRupee

                                size={24}

                                className="text-purple-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Amount

                              </p>

                              <h3 className="text-2xl font-bold text-gray-800">

                                ₹
                                {
                                  booking.amount
                                }

                              </h3>

                            </div>

                          </div>

                          {/* STATUS */}

                          <div className="flex items-center gap-3 mb-6">

                            <div className="bg-yellow-100 p-3 rounded-2xl">

                              <Clock

                                size={24}

                                className="text-yellow-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Status

                              </p>

                              <h3 className="font-bold text-green-600 flex items-center gap-2">

                                <CheckCircle size={18} />

                                Confirmed

                              </h3>

                            </div>

                          </div>

                          {/* QR */}

                          <div className="bg-gray-100 rounded-3xl p-5 flex justify-center">

                            <img

                              src={booking.qrCode}

                              alt="QR"

                              className="w-48 h-48 object-contain"
                            />

                          </div>

                        </div>

                      </motion.div>

                    ))
                  }

                </div>

              )
            }

          </>

        )
      }

    </div>
  );
}

export default OwnerBookings;