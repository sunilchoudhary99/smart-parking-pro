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

  MapPin

} from "lucide-react";

function ManageSlots() {

  const [slots, setSlots] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // FETCH OWNER SLOTS

  useEffect(() => {

    fetchSlots();

  }, []);

  const fetchSlots = async () => {

    try {

      setLoading(true);

      // TOKEN

      const token =
        localStorage.getItem(
          "token"
        );

      // OWNER SLOTS

      const res =
        await axios.get(

          "http://localhost:5000/api/slots/my",

          {

            headers: {

              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setSlots(
        res.data
      );

    } catch (err) {

      console.log(err);

      alert(

        err.response?.data
          ?.message ||

        "Failed to load slots"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">

              Manage Slots

            </h1>

            <p className="mt-2 text-indigo-100 text-lg">

              View and manage your parking slots

            </p>

          </div>

          <div className="bg-white/20 p-5 rounded-3xl">

            <CarFront size={50} />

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

                    No Slots Found

                  </h2>

                </div>

              ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                  {
                    slots.map((slot) => (

                      <motion.div

                        key={slot._id}

                        whileHover={{
                          scale: 1.02
                        }}

                        className="bg-white rounded-3xl shadow-xl overflow-hidden"
                      >

                        {/* TOP */}

                        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-6 text-white">

                          <div className="flex justify-between items-center">

                            <div>

                              <h2 className="text-3xl font-bold">

                                Slot
                                {
                                  slot.slotNumber
                                }

                              </h2>

                              <div className="flex items-center gap-2 mt-2 text-indigo-100">

                                <MapPin size={18} />

                                <span>

                                  {
                                    slot
                                    ?.parkingId
                                    ?.parkingName
                                  }

                                </span>

                              </div>

                            </div>

                            <div className="bg-white/20 p-4 rounded-2xl">

                              <CarFront size={35} />

                            </div>

                          </div>

                        </div>

                        {/* BODY */}

                        <div className="p-6">

                          {/* STATUS */}

                          <div className={`

                            flex items-center gap-3

                            px-5 py-4 rounded-2xl mb-6 font-bold text-xl

                            ${

                              slot.isOccupied

                              ? "bg-red-100 text-red-600"

                              : "bg-green-100 text-green-600"
                            }

                          `}>

                            {

                              slot.isOccupied

                              ? <XCircle size={28} />

                              : <CheckCircle size={28} />
                            }

                            {

                              slot.isOccupied

                              ? "Occupied"

                              : "Available"
                            }

                          </div>

                          {/* DETAILS */}

                          <div className="space-y-4">

                            <div className="flex justify-between">

                              <span className="text-gray-500 text-xl">

                                Slot Number

                              </span>

                              <span className="font-bold text-xl">

                                {
                                  slot.slotNumber
                                }

                              </span>

                            </div>

                            <div className="flex justify-between">

                              <span className="text-gray-500 text-xl">

                                Parking

                              </span>

                              <span className="font-bold text-xl">

                                {
                                  slot
                                  ?.parkingId
                                  ?.parkingName
                                }

                              </span>

                            </div>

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

export default ManageSlots;