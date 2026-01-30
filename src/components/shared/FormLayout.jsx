export default function FormLayout({ children }) {
  return (
    <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-4">{children}</div>
  );
}
