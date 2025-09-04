import { Header, Button, InputField, BackButton } from "@/components";

export function SecondTask(form, onClick, onChange) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px]  top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <InputField
            label="Email"
            value={form.Email}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, Email: e.target.value })}
          />
          <InputField
            label="Phone number"
            value={form.PhoneNumber}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, PhoneNumber: e.target.value })}
          />
          <InputField
            label="Password"
            value={form.Password}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, Password: e.target.value })}
          />

          <InputField
            label="Confirm Password"
            value={form.ConfirmPassword}
            placeholder={"Place holder"}
            onChange={(e) =>
              setForm({ ...form, ConfirmPassword: e.target.value })
            }
          />
        </div>

        <div className="flex">
          <Button onClick={onClick} variant="primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M15.705 7.41L14.295 6L8.29501 12L14.295 18L15.705 16.59L11.125 12L15.705 7.41Z"
                fill="#202124"
              />
            </svg>
            Back
          </Button>
          <Button onClick={onClick} variant="secondary">
            Continue 2/3
          </Button>
        </div>
      </div>
    </div>
  );
}
