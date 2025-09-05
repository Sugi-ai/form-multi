import { Header, Button } from "@/components";
import { useState } from "react";

export function ThirdTask({ form, setStep, setForm }) {
  const [error, setErrors] = useState({});

  setErrors(newErrors);
  if (!hasError) {
    setStep("step4");
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="border border-gray-300 bg-[#FFFFFF] text-black rounded-lg p-4 space-y-4 w-[480px]  top-[182px] left-[480px]">
        <Header />
        <div className="mt-7">
          <div>
            <div className="text-[#334155] mb-2 mt-3 font-semibold">
              Date of Birth <span className="text-red-500">*</span>
            </div>
            <input
              type="date"
              className="h-[44px] w-[416px] border border-[#cbd5e1] hover:border-[#0ca5e9] rounded-[8px] text-black text-[16px] pl-4"
            ></input>
          </div>
        </div>

        <div className="flex">
          <Button onClick={() => setStep("step2")} variant="primary">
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
            Continue 3/3
          </Button>
        </div>
      </div>
    </div>
  );
}
