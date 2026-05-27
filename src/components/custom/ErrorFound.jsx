import React from "react";
import { useNavigate } from "react-router-dom";
const ErrorFound = () => {
    const navigate = useNavigate();
  return (
    <div className="dark:bg-gray-800 bg-white flex h-screen w-full items-center justify-center">
      <div className="text-center">
        <h1 className=" font-bold  dark:text-white-600">500</h1>
        <p className="mt-2 text-lg font-semibold">Oops! Something went wrong</p>
        <p className="text-gray-500">
          We apologize for the inconvenience. <br /> Please try again later.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => history.go(-1)}
            className="bg-white text-gray-900 font-medium px-4 py-2 rounded hover:bg-gray-100"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="rounded-sm bg-indigo-600 text-white font-medium px-4 py-2  hover:bg-indigo-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorFound;
