import { useRoleContext } from "@/providers/RoleContext";
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const { user } = useRoleContext();

  let token = false;

  if (user?.role === "user") {
    token = !!localStorage.getItem("user-token");
  } else if (user?.role === "vendor") {
    token = !!localStorage.getItem("vendor-token");
  }

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
