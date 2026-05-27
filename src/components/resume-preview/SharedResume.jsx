import React, { useState, useEffect } from "react";
import ResumePreview from "../../Pages/ResumePreview";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { getResumeDetailsByID } from "../../service/resumeService";
import {  Loader2 } from "lucide-react";
const SharedResume = () => {
  const params = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [resumeInfo, setResumeInfo] = useState();

  useEffect(() => {
    getResumeDetails();
  }, []);

  const getResumeDetails = async () => {
    try {
      setIsLoading(true);
      const response = await getResumeDetailsByID(params.resumeId);

      setResumeInfo(response.data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      toast.error("Error to load resume details!");
    }
  };

  return (
    <div className="w-screen min-h-screen  flex dark:bg-gray-800 bg-white dark:text-white text-gray-800 justify-center items-center p-5">
      <div className="w-2xl">
        {isLoading ? (
          <div className="flex items-center justify-center w-full ">
            <Loader2
              className="animate-spin text-center dark:text-white text-purple-700"
              size={35}
            ></Loader2>{" "}
          </div>
        ) : (
          <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
            <ResumePreview className="text-gray-900" />
          </ResumeInfoContext.Provider>
        )}
      </div>
    </div>
  );
};

export default SharedResume;
