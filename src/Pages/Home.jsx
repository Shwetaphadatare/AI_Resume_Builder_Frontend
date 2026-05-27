import React from "react";
import Header from "../components/custom/Header";
import resume1Image from "/resume1.png";
import divBgImage from "/div-bg.png";
import resumeThemeImage from "/resume-theme.jpeg";
import userFriendlyImage from "/user-friendly.png";
import downloadResumeImage from "/download-resume.jpeg";
import { ThemeProvider, useTheme } from "../components/custom/theme-provider";
import { ModeToggle } from "../components/custom/mode-toggle";
const Home = () => {
  const { theme } = useTheme();

  return (
    <div className="dark:bg-gray-900  ">
      <div
        className="view dark:bg-gray-900 dark:text-white w-full  h-[500px] flex flex-col justify-start "
        style={{
          backgroundImage:
            theme === "dark"
              ? 'linear-gradient(to bottom, rgba(17, 24, 39, 0) 0%, #111827 100%), url("/Animated-Shape-dark.svg")'
              : 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 100%), url("/Animated-Shape5.svg")',
          backgroundSize: "cover",

          backgroundRepeat: "no-repeat",
        }}
      >
        {" "}
        <div className="mt-0 pt-0">
          <Header />
        </div>
        <div className="flex flex-col items-center mt-55  ">
          <h2
            className={`text-2xl md:text-5xl  fade-in-text font-bold text-center ${
              theme === "dark" ? "gradient-text-dark" : "gradient-text"
            } bg-white`}
          >
            Create a Professional Resume
            <br /> in Minutes with AI
          </h2>
          <label className="font-normal text-xs text-center dark:text-gray-300  text-gray-600 mt-2">
            Effortlessly create a standout resume with AI and boost your job
            application.
          </label>
        </div>
      </div>
      <div className="dark:bg-gray-900 bg-white w-full  h-full pb-7 py-11 pt-30">
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 ">
          <div
            className="block-div w-2/5 py-8 flex justify-center"
            style={{
            
              background:
                theme === "dark"
                  ? "radial-gradient(circle, #111827 0%, rgba(255,166,211,1) 0%, #111827 50%)"
                  : "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,166,211,1) 0%, rgba(255,255,255,1) 50%)",
            }}
          >
            <img
              src={resume1Image}
              className=""
              height={100}
              width={200}
              alt=""
            />
          </div>
          <div className="block-div w-2/5 slide-in-div">
            <p className="dark:text-gray-300 text-sm md:text-md font-medium text-gray-800 p-4">
              Unlock the power of AI to create a resume that truly reflects your
              skills, experience, and professional value. Our AI Resume Builder
              takes the guesswork out of resume writing, offering an intuitive
              and effortless way to generate a standout resume that grabs
              employers' attention.
            </p>
          </div>
        </div>
      </div>
      <div
        className="w-full h-full pb-7 py-6  dark:bg-custom-background-dark"
        style={{
          
          background:
            theme === "dark"
              ? "linear-gradient(352deg, #111827 0%, rgba(255,166,211,1) 0%, #111827 48%)"
              : "linear-gradient(352deg, rgba(255,255,255,1) 0%, rgba(255,166,211,1) 0%, rgba(255,255,255,1) 48%)",
        }}
      >
        <div className=" block-div animate-fadeInUp  flex justify-center  mb-3  p-3">
          <h2 className="text-2xl font-bold dark:text-gray-50 text-center  text-gray-900">
            Why choose our AI Resume Builder?
          </h2>
        </div>
        <div className="p-3 flex flex-col items-center">
          <div className="grid grid-cols-1 gap-x-9 px-6 gap-y-5 lg:grid-cols-3">
            <div
              className="block-div custom-hover w-[300px] h-[300px] md:w-[350px] md:h-[300px] shadow-lg shadow-purple-300  border-1 p-4 rounded-lg flex flex-col flex-wrap gap-y-3 justify-start items-center"
              style={{
                backgroundImage: `url(${divBgImage})`,
              }}
            >
              <h2 className="text-indigo-800 font-bold text-lg">
                User-Friendly UI
              </h2>
              <div className=" text-sm flex flex-col items-center">
                <p className="font-medium text-sm text-center text-gray-800">
                  Simple and intuitive interface for a smooth resume-building
                  experience.
                </p>
                <img
                  src={userFriendlyImage}
                  className="rounded-xl mt-4"
                  width={130}
                  height={140}
                />
              </div>
            </div>

            <div
              className="block-div w-[300px] h-[300px] md:w-[350px] md:h-[300px] custom-hover shadow-lg shadow-purple-300 bg-white border-1 p-4 rounded-lg flex flex-col flex-wrap gap-y-3 justify-start items-center"
              style={{
                backgroundImage: `url(${divBgImage})`,
              }}
            >
              <h2 className="text-indigo-800 font-bold text-lg">
                Download Resume
              </h2>
              <div className="text-sm flex flex-col items-center">
                <p className="font-medium text-sm text-center text-gray-800">
                  Easily download your resume in multiple formats, including
                  PDF.
                </p>
                <img
                  src={downloadResumeImage}
                  className="rounded-xl mt-3"
                  width={130}
                  height={140}
                />
              </div>
            </div>

            <div
              className="block-div w-[300px] h-[300px] md:w-[350px] md:h-[300px] custom-hover shadow-lg shadow-purple-300 bg-white border-1 p-4 rounded-lg flex flex-col flex-wrap gap-y-3 items-center"
              style={{
                backgroundImage: `url(${divBgImage})`,
              }}
            >
              <h2 className="text-indigo-800 font-bold text-lg">
                Customizable Themes
              </h2>
              <div className="text-sm flex flex-col items-center">
                <p className="font-medium text-sm text-center text-gray-800">
                  Choose from a variety of professional themes to suit your
                  style.
                </p>
                <img
                  src={resumeThemeImage}
                  className="rounded-lg mt-2"
                  width={150}
                  height={140}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
