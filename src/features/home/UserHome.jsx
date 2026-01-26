import CarousalSection from "@/components/shared/CarousalSection";
import ContentWrapper from "@/components/shared/ContentWrapper";
// import products from "@/data/products.json";
import PlaceCardSkeletonUi from "../places/components/PlaceCardSkeletonUi";
import { useAllProductsQuery } from "@/hooks/useProductsQuery";

const UserHome = () => {
  const requestBody = {
    pagination: {
      start: 0,
      totalItemCount: 100,
      number: 1,
      numberOfPages: 10,
    },
    search: {
      predicateObject: {
        additionalProp1: ["pesticide", "fertilizer"],
        additionalProp2: ["organic", "chemical"],
        additionalProp3: ["herbicide", "insecticide"],
      },
    },
    sort: {
      predicate: "name",
      reverse: false,
    },
  };
  const { data, isLoading } = useAllProductsQuery();
  console.log(data, "prodyuctdata");

  const products1 = data?.slice(0, 8) || [];
  const products2 = data?.slice(8, 15) || [];
  const products3 = data?.slice(15, 22) || [];
  const products4 = data?.slice(22, 29) || [];
  // const isLoading=false;
  return (
    <ContentWrapper>
      <div className="responsive-padding flex flex-col gap-8 ">
        <CarousalSection
          title="Popular Pesticides for Crop Protection"
          places={products1}
          loading={isLoading}
        />
        <CarousalSection
          title="Upcoming Pesticide Solutions for Next Season"
          places={products2}
          loading={isLoading}
        />
        <CarousalSection
          title="Herbicides for Effective Weed Control"
          places={products3}
          loading={isLoading}
        />
        <CarousalSection
          title="Fungicides to Safeguard Your Crops"
          places={products4}
          loading={isLoading}
        />
      </div>
    </ContentWrapper>
  );
};

export default UserHome;
