import { Header, Button, InputField } from "@/components";
import { useState } from "react";

export function FirstTask({ form, setStep, setForm }) {
  const [errors, setErrors] = useState({});

  function validateForm() {
    const newErrors = {};
    let hasError = false;

    if (form.firstName === "") {
      newErrors.firstName =
        "First name cannot contain special characters or numbers.";
      hasError = true;
    } else {
      newErrors.firstName = null;
    }

    if (form.lastName === "") {
      newErrors.lastName =
        "Last name cannot contain special characters or numbers.";
      hasError = true;
    } else {
      newErrors.lastName = null;
    }

    if (form.userName === "") {
      newErrors.userName =
        "This username is already taken. Please choose another one.";
      hasError = true;
    } else {
      newErrors.userName = null;
    }

    setErrors(newErrors);

    if (!hasError) {
      setStep("step2");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px] h-[655px] top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <InputField
            label="First name"
            value={form.firstName}
            placeholder="Place holder"
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            error={errors.firstName}
          />

          <InputField
            label="Last name"
            value={form.lastName}
            placeholder="Place holder"
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            error={errors.lastName}
          />

          <InputField
            label="User name"
            value={form.userName}
            placeholder="Place holder"
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
            error={errors.userName}
          />
        </div>

        <div className="">
          <Button onClick={validateForm}>Continue 1/3</Button>
        </div>
      </div>
    </div>
  );
}
