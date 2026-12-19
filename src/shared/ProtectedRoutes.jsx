import React from "react";
import { protectedRouteStyles as s } from "../assets/dummyStyle";
import { useAuth } from "./AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoutes = ({ allowedRole }) => {
  const { currentUser, ready } = useAuth();
  const location = useLocation();
  if (!ready) {
    console.log("Protected route : Auth not ready yet.");
  }

  if (!currentUser) {
    const hashToken = localStorage.getItem("library-auth-token");
    console.log(
      "Protected Route : No current User . HashToken :",
      !!hashToken,
      "AllowedRole :",
      allowedRole,
    );
  if (hashToken) {
    return (
      <div className={s.loadingContainer}>
        <div className={s.loadingCard}>Syncing your library workpace...</div>
      </div>
    );
  }

  return <Navigate to="/login" replace state={{from : location.pathname}}/>;


  }

  console.log("Protected Routed : CurrentUser:",
    currentUser.role,
    "AllowedRole :",
    allowedRole
  );

  if(currentUser.role !== allowedRole){
    console.warn("ProtectedRoute : Role mismatch ! Redirecting to login");
    return <Navigate to="/login" replace state={{
        from : loadingCard.pathname
    }}/>
  }


  console.log("Protected Route: Access granted");
  return <Outlet/>

};

export default ProtectedRoutes;
