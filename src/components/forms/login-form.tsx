import React from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

import { Asterisk, AsteriskIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export const LoginForm = () => {
  return (
    <form className="mt-8 ">
      <div className="grid text-start gap-2">
        <Label className="font-normal" htmlFor="">
          <span className="text-red-600">*</span> Email address
        </Label>
        <Input type="email" placeholder="joe@company.com" />
      </div>

      <div className="mt-6 grid text-start gap-2">
        <Label className="font-normal" htmlFor="">
          <span className="text-red-600">*</span> Password
        </Label>
        <Input type="password" placeholder="Password" />
        <Link
          className="text-sm text-primary-green-normal hover:underline"
          href={"/forgot-password"}
        >
          Forgot your password?
        </Link>
      </div>

      <div className="w-full mt-9">
        <Button className="w-full text-md" variant={"primary"}>
          Sign in
        </Button>
      </div>
    </form>
  );
};
