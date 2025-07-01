import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useStateContext } from "../Contextt/ContexteProvide"; // adjust path if needed

const AdminRoute = () => {
  const { adminToken } = useStateContext();

  // If adminToken exists, allow access, else redirect to /login
  return adminToken ? <Outlet /> : <Navigate to="/login" />;
};

export default AdminRoute;
