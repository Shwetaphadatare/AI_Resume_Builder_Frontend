import React from "react";
import { SignIn } from "@clerk/clerk-react";
const SignInPage = () => {
  return (
    <>
      <div className="w-screen h-screen   flex justify-center items-center">
        <SignIn signUpUrl="/auth/sign-up" />
      </div>
    </>
  );
};

export default SignInPage;
