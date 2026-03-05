export default function FormLayout({ children }) {
  return (
    <div
      className="
      grid 
      grid-cols-1 
      md:grid-cols-2 
      gap-y-4 
      gap-x-4
    "
    >
      {children}
    </div>
  );
}
