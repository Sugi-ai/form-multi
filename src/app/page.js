"use client";

// import { Header } from "@/components";
// import { Button } from "@/components/Button";
// import { InputField } from "@/components/inputField";

import { FirstTask, SecondTask, ThirdTask } from "@/components";
import { useState } from "react";

export default function Home({}) {
  const [step, setStep] = useState("step1");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirm: "",
  });

  console.log(form);

  if (step === "step1") {
    return (
      <div>
        <FirstTask form={form} setStep={setStep} setForm={setForm} />
      </div>
    );
  }

  if (step === "step2") {
    return (
      <div>
        <SecondTask form={form} setStep={setStep} setForm={setForm} />
      </div>
    );
  }
  if (step === "step3") {
    return (
      <div>
        <ThirdTask form={form} setStep={setStep} setForm={setForm} />
      </div>
    );
  }
}
