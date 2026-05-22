import React from "react";

import {

  NavLink,

  useNavigate

} from "react-router-dom";

import {

  LayoutDashboard,

  CarFront,

  CalendarCheck,

  PlusCircle,

  ParkingCircle,

  LogOut,

  Users

} from "lucide-react";

import {
  motion
} from "framer-motion";

function Sidebar() {

  const navigate = useNavigate();

  // USER DATA

  const user = JSON.parse(

    localStorage.getItem("user")
  );

  // LOGOUT

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  // USER MENU

  const userMenus = [

    {

      title: "Dashboard",

      icon: <LayoutDashboard size={22} />,

      path: "/user/dashboard"

    },

    {

      title: "Parking Slots",

      icon: <CarFront size={22} />,

      path: "/user/slots"

    },

    {

      title: "My Bookings",

      icon: <CalendarCheck size={22} />,

      path: "/user/bookings"

    }

  ];

  // OWNER MENU

  const ownerMenus = [

    {

      title: "Dashboard",

      icon: <LayoutDashboard size={22} />,

      path: "/owner/dashboard"

    },

    {

      title: "Add Parking",

      icon: <PlusCircle size={22} />,

      path: "/owner/add-parking"

    },

    {

      title: "Manage Slots",

      icon: <ParkingCircle size={22} />,

      path: "/owner/manage-slots"

    },

    {

      title: "Bookings",

      icon: <CalendarCheck size={22} />,

      path: "/owner/bookings"

    }

  ];

  // ROLE BASED MENU

  const menus =

    user?.role === "owner"

      ? ownerMenus

      : userMenus;

  return (

    <div className="w-[280px] min-h-screen bg-gradient-to-b from-indigo-700 via-blue-700 to-purple-700 text-white flex flex-col shadow-2xl">

      {/* LOGO */}

      <div className="p-8 border-b border-white/20">

        <div className="flex items-center gap-3">

          <div className="bg-white p-3 rounded-2xl">

            <ParkingCircle

              size={35}

              className="text-indigo-700"
            />

          </div>

          <div>

            <h1 className="text-2xl font-bold">

              Smart Parking

            </h1>

            <p className="text-sm text-gray-200">

              {
                user?.role === "owner"

                ? "Owner Panel"

                : "User Panel"
              }

            </p>

          </div>

        </div>

      </div>

      {/* USER INFO */}

      <div className="p-5">

        <div className="bg-white/10 p-4 rounded-2xl">

          <div className="flex items-center gap-3">

            <div className="bg-white p-3 rounded-full">

              <Users
                className="text-indigo-700"
              />

            </div>

            <div>

              <h2 className="font-bold">

                {user?.name}

              </h2>

              <p className="text-sm text-gray-200">

                {user?.email}

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* MENUS */}

      <div className="flex-1 px-5">

        <div className="space-y-3">

          {
            menus.map((menu) => (

              <NavLink

                key={menu.title}

                to={menu.path}

                className={({ isActive }) =>

                  `flex items-center gap-4 p-4 rounded-2xl font-semibold transition-all

                  ${
                    isActive

                    ? "bg-white text-indigo-700 shadow-lg"

                    : "hover:bg-white/10"
                  }`
                }
              >

                {menu.icon}

                {menu.title}

              </NavLink>

            ))
          }

        </div>

      </div>

      {/* LOGOUT */}

      <div className="p-5 border-t border-white/20">

        <motion.button

          whileHover={{
            scale: 1.03
          }}

          whileTap={{
            scale: 0.96
          }}

          onClick={logout}

          className="w-full bg-red-500 hover:bg-red-600 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-lg transition-all"
        >

          <LogOut size={20} />

          Logout

        </motion.button>

      </div>

    </div>
  );
}

export default Sidebar;