export default function Button({ children, onClick }) {
  return (
    <button
      className="bg-orange-500 text-white font-bold py-2 px-4 rounded hover:bg-orange-600"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
