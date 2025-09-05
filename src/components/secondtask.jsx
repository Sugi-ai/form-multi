import { Header, Button, InputField } from "@/components";
import { useState } from "react";

export function SecondTask({ form, setStep, setForm }) {
  const [errors, setErrors] = useState({});

  function validateForm() {
    const newErrors = {};
    let hasError = false;

    if (form.email === "") {
      newErrors.email = "Please provide a valid email address.";
      hasError = true;
    } else {
      newErrors.email = null;
    }

    if (form.phoneNumber === "") {
      newErrors.phoneNumber = "Please enter a valid phone number.";
      hasError = true;
    } else {
      newErrors.phoneNumber = null;
    }

    if (form.password === "") {
      newErrors.password = "Password must include letters and numbers.";
      hasError = true;
    } else {
      newErrors.password = null;
    }

    if (form.confirm !== form.password) {
      newErrors.confirm = "Passwords do not match. Please try again.";
      hasError = true;
    } else {
      newErrors.confirm = null;
    }

    setErrors(newErrors);

    if (!hasError) {
      setStep("step3");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px]  top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <InputField
            label="Email"
            value={form.email}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <InputField
            label="Phone number"
            value={form.phoneNumber}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            error={errors.phoneNumber}
          />
          <InputField
            label="Password"
            value={form.password}
            placeholder={"Place holder"}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />

          <InputField
            label="Confirm Password"
            value={form.confirmPassword}
            placeholder={"Place holder"}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            error={errors.confirmPassword}
          />
        </div>

        <div className="flex">
          <Button onClick={() => setStep("step1")} variant="primary">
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
          <Button onClick={validateForm} variant="secondary">
            Continue 2/3
          </Button>
        </div>
      </div>
    </div>
  );
}
