"use client";

// import { Header } from "@/components";
// import { Button } from "@/components/Button";
// import { InputField } from "@/components/inputField";

import { FirstTask, SecondTask } from "@/components";
import { useState } from "react";

export default function Home({}) {
  const [step, setStep] = useState("step1");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    userName: "",
  });

  console.log(form);

  if (step === "step1") {
    return (
      <div>
        <FirstTask
          form={form}
          onClick={() => setStep("step2")}
          onChange={setForm}
        />
      </div>
    );
  }

  if (step === "step2") {
    return (
      <div>
        <SecondTask form={form} onClick={() => setStep("step3")} />
      </div>
    );
  }
}
