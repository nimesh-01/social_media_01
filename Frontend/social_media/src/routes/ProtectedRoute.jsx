import React from "react";
import { Navigate } from "react-router-dom";

const getCookie = (name) => {
  const match = document.cookie.match(
    new RegExp("(^| )" + name + "=([^;]+)")
  );
  return match ? decodeURIComponent(match[2]) : null;
};

const ProtectedRoute = ({ children }) => {
  const token = getCookie("token");
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
