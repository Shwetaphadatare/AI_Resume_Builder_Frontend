import React, { useEffect, useState } from "react";
import AddResume from "../partials/AddResume";
import { useUser } from "@clerk/clerk-react";
import axios from "axios";
import ResumeCard from "../partials/ResumeCard";
import { getAllResumesOfUser } from "../service/resumeService";

const Dashboard = () => {
  const { user } = useUser();
  const profile = user;
  const [allResume, setAllResume] = useState([]);
  const [loading, setLoading] = useState(false);
  const userId = user?.id;

  useEffect(() => {
    user && getAllResume();
  }, [user]);

  const getAllResume = async () => {
    try {
      setLoading(true);
      const response = await getAllResumesOfUser(userId);
      setAllResume(response.data);
      setTimeout(() => {
        setLoading(false);
      }, 3000);
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <div
      className=" p-10 md:px-20 lg:px-32 h-full min-h-screen dark:bg-gray-900 min-w-screen"
      style={{
        backgroundImage: "url('/Rect-Light2.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {loading ? (
        <div className="w-full min:w-screen h-full flex justify-center items-center mt-20 ">
          <span className="loader border-5  border-violet-600 dark:border-violet-200"></span>
        </div>
      ) : (
        <>
          <h2 className="font-bold text-3xl">My Resume </h2>

          <p>Start creating AI resume to your next Job role </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            <AddResume user_Id={userId} />

            {Array.isArray(allResume) &&
              allResume.map((resume, index) => (
                <ResumeCard
                  key={index}
                  resume={resume}
                  index={index}
                  getAllResume={getAllResume}
                />
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
