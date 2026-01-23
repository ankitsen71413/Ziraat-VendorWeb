import useIsMobile from "@/hooks/useInMobile";
import AllProductList from "./AllProductList";
import VendorHomeScreen from "./VendorHomeScreen";
import AddedProducts from "./AddedProducts";

export default function VendorHome() {
  const isMobile = useIsMobile();

  return isMobile ? <AddedProducts /> : <VendorHomeScreen />;
}
