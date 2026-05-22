import React from "react";

import {

  Navigate

} from "react-router-dom";

function ProtectedRoute({

  children,

  allowedRole

}) {

  // TOKEN

  const token =
    localStorage.getItem("token");

  // USER

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  // NOT LOGGED IN

  if (!token) {

    return (
      <Navigate to="/login" />
    );
  }

  // ROLE CHECK

  if (

    allowedRole &&

    user?.role !== allowedRole

  ) {

    return (
      <Navigate to="/login" />
    );
  }

  // ACCESS ALLOWED

  return children;
}

export default ProtectedRoute;