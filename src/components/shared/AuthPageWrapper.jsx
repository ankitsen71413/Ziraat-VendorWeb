import { NavLink } from "react-router-dom";
import ContentWrapper from "./ContentWrapper";

export default function AuthPageWrapper({ children }) {
  return (
    <ContentWrapper compactScreen className={"mt-10"}>
      <div className=" flex flex-col ">
        <NavLink to="/" className="flex items-center gap-2 ">
          {/* <img
            src="assets/images/ziraat.jpeg"
            alt="ziraat"
            width={80}
            height={80}
          /> */}
        </NavLink>

        <div>{children}</div>
      </div>
    </ContentWrapper>
  );
}
