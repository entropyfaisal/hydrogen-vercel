import React from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export const ForgotPasswordForm = () => {
  return (
    <form className="mt-8">
      <div className="grid text-start gap-2">
        <Label className="font-normal">
          <span className="text-red-600">*</span> Email address
        </Label>
        <Input type="email" placeholder="joe@company.com" />
      </div>

      <Button className="w-full mt-8" variant={"primary"}>
        Submit
      </Button>
    </form>
  );
};
