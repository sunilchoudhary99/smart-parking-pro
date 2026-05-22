import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";


// COMPONENTS

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";


// AUTH PAGES

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";


// USER PAGES

import UserDashboard from "./pages/user/UserDashboard";
import UserSlots from "./pages/user/UserSlots";
import UserBookings from "./pages/user/UserBookings";
import UserProfile from "./pages/user/UserProfile";


// OWNER PAGES

import OwnerDashboard from "./pages/owner/OwnerDashboard";
import AddParking from "./pages/owner/AddParking";
import ManageSlots from "./pages/owner/ManageSlots";
import OwnerBookings from "./pages/owner/OwnerBookings";
import Revenue from "./pages/owner/Revenue";
import LiveUpdates from "./pages/owner/LiveUpdates";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={<Register />}
        />



        {/* USER ROUTES */}

        <Route

          path="/user/*"

          element={

            <ProtectedRoute
              allowedRole="user"
            >

              <div className="flex min-h-screen bg-gray-100">

                {/* SIDEBAR */}

                <Sidebar />

                {/* MAIN */}

                <div className="flex-1 p-6 overflow-auto">

                  <Routes>

                    <Route
                      path="dashboard"
                      element={<UserDashboard />}
                    />

                    <Route
                      path="slots"
                      element={<UserSlots />}
                    />

                    <Route
                      path="bookings"
                      element={<UserBookings />}
                    />

                    <Route
                      path="profile"
                      element={<UserProfile />}
                    />

                    {/* DEFAULT */}

                    <Route
                      path="*"
                      element={
                        <Navigate to="dashboard" />
                      }
                    />

                  </Routes>

                </div>

              </div>

            </ProtectedRoute>
          }
        />



        {/* OWNER ROUTES */}

        <Route

          path="/owner/*"

          element={

            <ProtectedRoute
              allowedRole="owner"
            >

              <div className="flex min-h-screen bg-gray-100">

                {/* SIDEBAR */}

                <Sidebar />

                {/* MAIN */}

                <div className="flex-1 p-6 overflow-auto">

                  <Routes>

                    <Route
                      path="dashboard"
                      element={<OwnerDashboard />}
                    />

                    <Route
                      path="add-parking"
                      element={<AddParking />}
                    />

                    <Route
                      path="manage-slots"
                      element={<ManageSlots />}
                    />

                    <Route
                      path="bookings"
                      element={<OwnerBookings />}
                    />

                    <Route
                      path="revenue"
                      element={<Revenue />}
                    />

                    <Route
                      path="live-updates"
                      element={<LiveUpdates />}
                    />

                    {/* DEFAULT */}

                    <Route
                      path="*"
                      element={
                        <Navigate to="dashboard" />
                      }
                    />

                  </Routes>

                </div>

              </div>

            </ProtectedRoute>
          }
        />



        {/* DEFAULT ROUTE */}

        <Route

          path="*"

          element={
            <Navigate to="/login" />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;