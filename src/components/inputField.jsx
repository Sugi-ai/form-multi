export function InputField({ value, onChange, label, placeholder, error }) {
  return (
    <div className="mb-8">
      <div className="text-[#334155] mb-2 mt-3 font-semibold">
        {label} <span className="text-red-500">*</span>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="border border-[#0CA5E9] rounded-md p-[12px] w-[416px] h-[44px] "
        value={value}
        onChange={onChange}
      />

      {error && <div className="text-red-500 text-sm font-normal">{error}</div>}
    </div>
  );
}
