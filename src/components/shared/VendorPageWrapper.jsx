export default function VendorAuthPageWrapper({ children }) {
  return (
    <div className="flex flex-col">
      <div>{children}</div>
    </div>
  );
}
