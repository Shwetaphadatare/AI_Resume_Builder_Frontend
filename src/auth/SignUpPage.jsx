import { SignUp } from "@clerk/clerk-react";
import React from "react";

const SignUpPage = () => {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <SignUp signInUrl="/auth/sign-in" />
    </div>
  );
};

export default SignUpPage;
