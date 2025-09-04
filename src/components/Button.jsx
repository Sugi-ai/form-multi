export function Button({ onClick, children, variant }) {
  return (
    <button
      onClick={onClick}
      type="submit"
      className="bg-[#121316] w-full flex justify-center text-white rounded-md p-[12px]
      mt-6 hover:bg-blue-600"
    >
      {children}
    </button>
  );
}
