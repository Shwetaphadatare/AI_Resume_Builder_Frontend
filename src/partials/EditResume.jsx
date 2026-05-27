import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FormSection from "../Pages/FormSection";
import ResumePreview from "../Pages/ResumePreview";
import { ResumeInfoContext } from "../context/ResumeInfoContext";
import { toast } from "sonner";
import { getResumeDetailsByID } from "../service/resumeService";

const EditResume = () => {
  const params = useParams();

  const [resumeInfo, setResumeInfo] = useState();
  
  useEffect(() => {
    getResumeDetails();
  }, []);

  const getResumeDetails = async () => {
    try {
      const response = await getResumeDetailsByID(params.resumeId);

      setResumeInfo(response.data);
    } catch (error) {
      toast.error("Error to load resume details!");
    }
  };
  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div className="grid grid-cols-1 md:grid-cols-2 p-2 md:p-10 gap-10 dark:bg-gray-900 min-h-screen w-screen">
        <FormSection resumeId={params.resumeId} />
        <ResumePreview />
      </div>
    </ResumeInfoContext.Provider>
  );
};

export default EditResume;
