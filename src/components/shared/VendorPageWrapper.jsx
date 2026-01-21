import ContentWrapper from "./ContentWrapper";

export default function VendorAuthPageWrapper({ children }) {
  return (
    <ContentWrapper>
      <div className="flex flex-col">
        <div>{children}</div>
      </div>
    </ContentWrapper>
  );
}
