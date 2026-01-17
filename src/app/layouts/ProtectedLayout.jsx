import Footer from "@/components/Footer";
import Header from "@/components/header/Index";
import useIsMobile from "@/hooks/useInMobile";
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useRoleContext } from "../../providers/RoleContext";

const ProtectedLayout = () => {
  const isMobile = useIsMobile();
  const location = useLocation();
  const { user } = useRoleContext();

  const firstPath = location.pathname.split("/")[1];
  const isCartPage = location.pathname === "/cart";
  const isPlacePage = firstPath === "place";

  const showHeaderFooter = user.role === "user";

  let bottomPadding = "";
  if (isMobile && showHeaderFooter) {
    if (isCartPage) {
      bottomPadding = "pb-28";
    } else if (isPlacePage) {
      bottomPadding = "pb-44";
    } else {
      bottomPadding = "pb-12";
    }
  }

  return (
    <>
      {showHeaderFooter && <Header />}

      <div className="min-h-screen">
        <Outlet />
      </div>

      {showHeaderFooter && (
        <div className={bottomPadding}>
          <Footer />
        </div>
      )}
    </>
  );
};

export default ProtectedLayout;
