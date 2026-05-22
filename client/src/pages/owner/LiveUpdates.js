import React, {

  useEffect,

  useState

} from "react";

import {
  io
} from "socket.io-client";

import {
  motion
} from "framer-motion";

import {

  Bell,

  CarFront,

  CheckCircle,

  Clock

} from "lucide-react";


// SOCKET

const socket = io(

  "http://localhost:5000"
);

function LiveUpdates() {

  const [updates, setUpdates] =
    useState([]);

  // SOCKET LISTENER

  useEffect(() => {

    socket.on(

      "slotBooked",

      (data) => {

        const newUpdate = {

          id: Date.now(),

          slotId: data.slotId,

          time: new Date()
            .toLocaleTimeString()
        };

        setUpdates((prev) => [

          newUpdate,

          ...prev
        ]);
      }
    );

    return () => {

      socket.off("slotBooked");
    };

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl shadow-2xl p-8 text-white mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-white/20 p-4 rounded-3xl">

            <Bell size={45} />

          </div>

          <div>

            <h1 className="text-4xl font-bold">

              Live Updates

            </h1>

            <p className="mt-2 text-indigo-100 text-lg">

              Real-time parking booking activity

            </p>

          </div>

        </div>

      </div>

      {/* EMPTY */}

      {
        updates.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

            <Bell

              size={70}

              className="mx-auto text-gray-400"
            />

            <h2 className="text-3xl font-bold text-gray-700 mt-5">

              Waiting For Live Activity

            </h2>

            <p className="text-gray-500 mt-2">

              Booking notifications will appear here

            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {
              updates.map((update) => (

                <motion.div

                  key={update.id}

                  initial={{
                    opacity: 0,
                    y: 20
                  }}

                  animate={{
                    opacity: 1,
                    y: 0
                  }}

                  className="bg-white rounded-3xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center"
                >

                  {/* LEFT */}

                  <div className="flex items-center gap-5">

                    <div className="bg-green-100 p-4 rounded-2xl">

                      <CarFront

                        size={35}

                        className="text-green-600"
                      />

                    </div>

                    <div>

                      <h2 className="text-2xl font-bold text-gray-800">

                        Slot Booked

                      </h2>

                      <p className="text-gray-500 mt-1">

                        Slot ID:
                        {
                          update.slotId
                        }

                      </p>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="flex items-center gap-3 mt-4 md:mt-0">

                    <div className="bg-blue-100 p-3 rounded-2xl">

                      <Clock

                        size={24}

                        className="text-blue-600"
                      />

                    </div>

                    <div>

                      <p className="text-gray-500 text-sm">

                        Booking Time

                      </p>

                      <h3 className="font-bold text-gray-800">

                        {
                          update.time
                        }

                      </h3>

                    </div>

                  </div>

                  {/* STATUS */}

                  <div className="mt-4 md:mt-0">

                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold flex items-center gap-2">

                      <CheckCircle size={18} />

                      Live

                    </span>

                  </div>

                </motion.div>

              ))
            }

          </div>

        )
      }

    </div>
  );
}

export default LiveUpdates;