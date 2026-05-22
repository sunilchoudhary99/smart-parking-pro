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

  CheckCircle,

  XCircle,

  MapPin,

  RefreshCw,

  ParkingCircle

} from "lucide-react";

function UserSlots() {

  const [slots, setSlots] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // USER

  const user = JSON.parse(

    localStorage.getItem("user")
  );

  // FETCH SLOTS

  useEffect(() => {

    fetchSlots();

  }, []);

  const fetchSlots = async () => {

    try {

      setLoading(true);

      const res = await axios.get(

        "http://localhost:5000/api/slots"
      );

      setSlots(res.data);

    } catch (err) {

      console.log(err);

      alert("Failed to load slots");

    } finally {

      setLoading(false);
    }
  };

  // BOOK SLOT

  const bookSlot = async (

    slotId,

    parkingId

  ) => {

    try {

      await axios.post(

        "http://localhost:5000/api/bookings",

        {

          userId: user._id,

          parkingId,

          slotId

        }
      );

      alert(
        "Slot Booked Successfully"
      );

      fetchSlots();

    } catch (err) {

      console.log(err);

      alert(

        err.response?.data?.message ||

        "Booking Failed"
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold flex items-center gap-3">

              <ParkingCircle size={40} />

              Parking Slots

            </h1>

            <p className="mt-3 text-blue-100 text-lg">

              Find and book available parking slots

            </p>

          </div>

          {/* REFRESH */}

          <button

            onClick={fetchSlots}

            className="flex items-center gap-2 bg-white text-blue-700 px-5 py-3 rounded-2xl font-semibold shadow-lg mt-5 md:mt-0 hover:bg-gray-100 transition-all"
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

              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>

              <p className="mt-4 text-gray-600 text-lg">

                Loading Slots...

              </p>

            </div>

          </div>

        ) : (

          <>

            {
              slots.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

                  <CarFront

                    size={70}

                    className="mx-auto text-gray-400"
                  />

                  <h2 className="text-3xl font-bold text-gray-700 mt-5">

                    No Slots Available

                  </h2>

                  <p className="text-gray-500 mt-2">

                    Parking slots will appear here

                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                  {
                    slots.map((slot) => (

                      <motion.div

                        key={slot._id}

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

                                Slot
                                {
                                  slot.slotNumber
                                }

                              </h2>

                              <div className="flex items-center gap-2 mt-2 text-blue-100">

                                <MapPin size={18} />

                                <p>

                                  {
                                    slot
                                    .parkingId
                                    ?.parkingName ||

                                    "Main Parking"
                                  }

                                </p>

                              </div>

                            </div>

                            <div className="bg-white/20 p-3 rounded-2xl">

                              <CarFront size={35} />

                            </div>

                          </div>

                        </div>

                        {/* BODY */}

                        <div className="p-6">

                          {/* STATUS */}

                          <div className="mb-6">

                            {
                              slot.isOccupied ? (

                                <div className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-3 rounded-2xl font-semibold">

                                  <XCircle size={20} />

                                  Occupied

                                </div>

                              ) : (

                                <div className="flex items-center gap-2 bg-green-100 text-green-600 px-4 py-3 rounded-2xl font-semibold">

                                  <CheckCircle size={20} />

                                  Available

                                </div>

                              )
                            }

                          </div>

                          {/* BUTTON */}

                          {
                            !slot.isOccupied ? (

                              <motion.button

                                whileHover={{
                                  scale: 1.03
                                }}

                                whileTap={{
                                  scale: 0.95
                                }}

                                onClick={() =>

                                  bookSlot(

                                    slot._id,

                                    slot.parkingId
                                    ?._id
                                  )
                                }

                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg transition-all"
                              >

                                Book Now

                              </motion.button>

                            ) : (

                              <button

                                disabled

                                className="w-full bg-gray-300 text-gray-600 py-4 rounded-2xl font-bold cursor-not-allowed"
                              >

                                Not Available

                              </button>

                            )
                          }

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

export default UserSlots;