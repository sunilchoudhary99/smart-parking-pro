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

  CheckCircle

} from "lucide-react";

function UserBookings() {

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

      alert("Failed to load bookings");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold flex items-center gap-3">

              <CalendarCheck size={40} />

              My Bookings

            </h1>

            <p className="mt-3 text-blue-100 text-lg">

              View your parking booking history & QR codes

            </p>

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

                Loading Bookings...

              </p>

            </div>

          </div>

        ) : (

          <>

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

                    Your bookings will appear here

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

                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white">

                          <div className="flex justify-between items-center">

                            <div>

                              <h2 className="text-2xl font-bold">

                                Booking

                              </h2>

                              <p className="text-blue-100 text-sm mt-1">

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

                          {/* SLOT */}

                          <div className="flex items-center gap-3 mb-5">

                            <div className="bg-blue-100 p-3 rounded-2xl">

                              <CarFront

                                size={24}

                                className="text-blue-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Parking Slot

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

                            <div className="bg-green-100 p-3 rounded-2xl">

                              <IndianRupee

                                size={24}

                                className="text-green-600"
                              />

                            </div>

                            <div>

                              <p className="text-gray-500 text-sm">

                                Amount Paid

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

                                Booking Status

                              </p>

                              <h3 className="font-bold text-green-600 flex items-center gap-2">

                                <CheckCircle size={18} />

                                Confirmed

                              </h3>

                            </div>

                          </div>

                          {/* QR CODE */}

                          <div className="bg-gray-100 rounded-3xl p-5 flex justify-center">

                            <img

                              src={booking.qrCode}

                              alt="QR Code"

                              className="w-52 h-52 object-contain"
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

export default UserBookings;