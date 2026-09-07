import { useEffect, Suspense } from "react";
import { Routes } from "react-router-dom";
import { Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "leaflet/dist/leaflet.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { getItemFromLocalStorage } from "./utils/localStorage";
import Spinner from "./components/ui/Spinner";
import axiosInstance from "./api/client/axiosInstance";
import { useRoleContext } from "./providers/RoleContext";
import UserRoutes from "./routes/user.routes";
import VendorRoutes from "./routes/vendor.routes";
import useScrollToTop from "./hooks/useScrollToTop";
import CookieBanner from "./consent/cookieBanner";
import { NotificationsProvider } from "./providers/NotificationProvider";

function App() {
  useScrollToTop();
  useEffect(() => {
    axiosInstance.defaults.headers.common["Authorization"] =
      `Bearer ${getItemFromLocalStorage("userLoginToken")}`;
  }, []);

  const { user } = useRoleContext();

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <NotificationsProvider>
        <Suspense fallback={<Spinner />}>
          <Routes>
            {user.role === "user" && UserRoutes}
            {user.role === "vendor" && VendorRoutes}
          </Routes>
        </Suspense>
        <CookieBanner />
        <ToastContainer
          autoClose={2000}
          transition={Slide}
          style={{ zIndex: 99999 }}
        />
      </NotificationsProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
