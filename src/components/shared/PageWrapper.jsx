export default function PageWrapper({ children }) {
  return (
    <div className="min-h-screen bg-[var(--color-black-hover)]">
      {children}
    </div>
  );
}
