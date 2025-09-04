import { Header, Button, InputField } from "@/components";

export function SecondTask(form, onClick) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px] h-[655px] top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <InputField
            label="Email"
            value={form.Email}
            placeholder={"Email"}
            onChange={(e) => setForm({ ...form, Email: e.target.value })}
          />
          <InputField
            label="Last name"
            value={form.lastName}
            placeholder={"lastname..."}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
          <InputField
            label="User name"
            value={form.userName}
            placeholder={"username..."}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
          />
        </div>

        <div className="">
          <Button onClick={onClick}>Cont 2/3</Button>
        </div>
      </div>
    </div>
  );
}
