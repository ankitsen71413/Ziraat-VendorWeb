export default function ActiveToggle({ value, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition ${
        value ? "bg-green-500" : "bg-gray-300"
      }`}
      aria-label="Toggle active status"
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
          value ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}
