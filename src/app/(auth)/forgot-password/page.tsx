import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";
import React from "react";

export default function ForgotPassword() {
  return (
    <>
      <div className="grid text-center xl:max-w-md xl:w-full">
        <h1 className="font-medium text-4xl">Forgot your password?</h1>
        <p className="text-text-sub-text mt-4 text-sm">
          Don’t worry, Enter your email below to recover your password
        </p>

        <ForgotPasswordForm />
      </div>
    </>
  );
}
