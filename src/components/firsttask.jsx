import { Header, Button, InputField } from "@/components";

export function FirstTask({ form, onClick, onChange }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px] h-[655px] top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <InputField
            label="First name"
            value={form.firstName}
            placeholder="Place holder"
            onChange={(e) => onChange({ ...form, firstName: e.target.value })}
          />
          <InputField
            label="Last name"
            value={form.lastName}
            placeholder="Place holder"
            onChange={(e) => onChange({ ...form, lastName: e.target.value })}
          />
          <InputField
            label="User name"
            value={form.userName}
            placeholder="Place holder"
            onChange={(e) => onChange({ ...form, userName: e.target.value })}
          />
        </div>

        <div className="">
          <Button onClick={onClick}>Cont 1/3</Button>
        </div>
      </div>
    </div>
  );
}
