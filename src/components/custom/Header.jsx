import React from "react";
import { UserButton, useUser } from "@clerk/clerk-react";
import logo from "/logo.svg";
import logoDark from "/logoDark.svg";
import { Button } from "../ui/button.jsx";
import { Link } from "react-router-dom";
import { ModeToggle } from "./mode-toggle.jsx";
import { useTheme } from "./theme-provider.jsx";
import { LayoutDashboard } from "lucide-react";

const Header = () => {
  const { user, isSignedIn } = useUser();
  const { theme } = useTheme();

  
  return (
    <>
      <div className=" flex justify-between px-3 py-3 ">
        <div className="">
          <Link to="">
            <img
              src={theme === "dark" ? logoDark : logo}
              width={150}
              height={150}
              alt=""
            />
          </Link>
        </div>

        <div className="">
          {isSignedIn ? (
            <div className="me-2 flex items-center gap-5">
              <ModeToggle></ModeToggle>
              <Link to="/dashboard">
                {" "}
                <Button className="hidden md:block bg-gradient-to-r from-pink-400 to-indigo-400 text-white hover:bg-gradient-to-r hover:from-pink-400 hover:to-purple-400">
                  Dashboard
                </Button>
                <Button className="block md:hidden bg-gradient-to-r from-pink-400 to-indigo-400 text-white hover:bg-gradient-to-r hover:from-pink-400 hover:to-purple-400">
                  <LayoutDashboard />
                </Button>
              </Link>
              <UserButton />
            </div>
          ) : (
            <div className="me-2 flex gap-2">
              <Link to="/auth/sign-in">
                <Button className=" text-white hover:bg-purple-600 bg-purple-500">
                  Login
                </Button>
              </Link>
              <Link to="/auth/sign-up">
                <Button className=" hidden md:block bg-gradient-to-r from-pink-400 to-indigo-400 text-white hover:bg-gradient-to-r hover:from-pink-400 hover:to-purple-400">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
