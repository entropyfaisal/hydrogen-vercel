import { LoginForm } from "@/components/forms/login-form";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/icons";
import { SeperatorText } from "@/components/ui/seperator-text";
import React from "react";

export default function page() {
  return (
    <div className="grid text-center xl:max-w-md xl:w-full">
      <h1 className="font-medium text-4xl">Welcome back</h1>
      <p className="text-text-sub-text mt-4 text-sm">
        Please enter your credentials to login.
      </p>

      <LoginForm />
      <SeperatorText className="my-8">or</SeperatorText>
      <Button className="w-full text-md" variant={"white"}>
        <GoogleIcon className="w-6 h-6" />
        Continue with Google
      </Button>
      <div className="mt-8">
        <p className="font-normal text-text-sub-text text-md">
          Don't have an account?{" "}
          <span className="text-primary-green-normal underline">
            Create your account.
          </span>
        </p>
      </div>
    </div>
  );
}
