import useIsMobile from "@/hooks/useInMobile";
import AllProductList from "./AllProductList";
import VendorHomeScreen from "./VendorHomeScreen";

export default function VendorHome() {
  const isMobile = useIsMobile();

  return isMobile ? <AllProductList /> : <VendorHomeScreen />;
}
