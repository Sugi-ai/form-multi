export function Button({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      type="submit"
      className="bg-[#121316] text-white rounded-md p-[12px]
      w-[416px] h-[44px] mt-6 hover:bg-blue-600"
    >
      <div>
        <span className="flex items-center justify-center gap-2 text-base font-medium ">
          {children}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </span>
      </div>
    </button>
  );
}
