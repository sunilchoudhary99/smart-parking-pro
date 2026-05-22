import React, {

  useEffect,

  useState

} from "react";

import axios from "axios";

import {
  motion
} from "framer-motion";

import {

  IndianRupee,

  TrendingUp,

  CalendarCheck,

  Wallet,

  CarFront

} from "lucide-react";

function Revenue() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH BOOKINGS

  useEffect(() => {

    fetchRevenue();

  }, []);

  const fetchRevenue = async () => {

    try {

      setLoading(true);

      const res = await axios.get(

        "http://localhost:5000/api/bookings"
      );

      setBookings(res.data);

    } catch (err) {

      console.log(err);

      alert("Failed to load revenue");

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

  // TOTAL BOOKINGS

  const totalBookings =
    bookings.length;

  // AVG REVENUE

  const averageRevenue =

    totalBookings > 0

      ? Math.floor(
          totalRevenue /
          totalBookings
        )

      : 0;

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-white/20 p-4 rounded-3xl">

            <TrendingUp size={45} />

          </div>

          <div>

            <h1 className="text-4xl font-bold">

              Revenue Analytics

            </h1>

            <p className="mt-2 text-green-100 text-lg">

              Track your parking earnings

            </p>

          </div>

        </div>

      </div>

      {/* LOADING */}

      {
        loading ? (

          <div className="flex justify-center items-center h-64">

            <div className="text-center">

              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto"></div>

              <p className="mt-4 text-gray-600 text-lg">

                Loading Revenue...

              </p>

            </div>

          </div>

        ) : (

          <>

            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              {/* TOTAL REVENUE */}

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

                  <div className="bg-green-100 p-4 rounded-2xl">

                    <IndianRupee

                      size={35}

                      className="text-green-600"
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
                        totalBookings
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

              {/* AVERAGE */}

              <motion.div

                whileHover={{
                  scale: 1.03
                }}

                className="bg-white rounded-3xl shadow-lg p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="text-gray-500">

                      Average Revenue

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                      ₹
                      {
                        averageRevenue
                      }

                    </h1>

                  </div>

                  <div className="bg-purple-100 p-4 rounded-2xl">

                    <Wallet

                      size={35}

                      className="text-purple-600"
                    />

                  </div>

                </div>

              </motion.div>

            </div>

            {/* RECENT REVENUE */}

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-2xl font-bold text-gray-800 mb-6">

                Recent Transactions

              </h2>

              {
                bookings.length === 0 ? (

                  <div className="text-center py-16">

                    <CarFront

                      size={70}

                      className="mx-auto text-gray-400"
                    />

                    <h2 className="text-3xl font-bold text-gray-700 mt-5">

                      No Revenue Yet

                    </h2>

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

                          className="border rounded-3xl p-5 flex justify-between items-center"
                        >

                          <div className="flex items-center gap-4">

                            <div className="bg-green-100 p-4 rounded-2xl">

                              <IndianRupee

                                size={28}

                                className="text-green-600"
                              />

                            </div>

                            <div>

                              <h3 className="text-xl font-bold">

                                Booking Revenue

                              </h3>

                              <p className="text-gray-500">

                                ID:
                                {
                                  booking._id
                                  .slice(0, 10)
                                }

                              </p>

                            </div>

                          </div>

                          <div className="text-right">

                            <h2 className="text-2xl font-bold text-green-600">

                              ₹
                              {
                                booking.amount
                              }

                            </h2>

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

export default Revenue;