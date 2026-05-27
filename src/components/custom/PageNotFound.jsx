import React from "react";
import { Link } from "react-router-dom";


const PageNotFound = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold text-gray-500 dark:text-gray-300">
        Oops! It looks like you're lost. Let's get you back to the{" "}
        <Link to={"/"} style={{ color: "violet" }}>
          {" "}
          homepage.
        </Link>
      </h2>
      <img src="/pageNotFound.svg" width={400} height={400} />
    </div>
  );
};

export default PageNotFound;
