import React, { useContext } from "react";
import { ResumeInfoContext } from "../context/ResumeInfoContext";
import PersonalDetails from "../components/resume-preview/PersonalDetails";
import SummaryPreview from "../components/resume-preview/SummaryPreview";
import ExperiencePreview from "../components/resume-preview/ExperiencePreview";
import EducationPreview from "../components/resume-preview/EducationPreview";
import SkillsPreview from "../components/resume-preview/SkillsPreview";
import ProjectPreview from "../components/resume-preview/ProjectPreview";

const ResumePreview = () => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  return (
    <div
      className="shadow-lg h-full p-14 border-t-[20px] dark:shadow-gray-500 dark:shadow-md"
      style={{
        borderColor: resumeInfo?.themeColor,
      }}
    >
      {/* Personal Details */}
      <PersonalDetails resumeInfo={resumeInfo} />

      <SummaryPreview resumeInfo={resumeInfo}></SummaryPreview>
      <ExperiencePreview resumeInfo={resumeInfo} />
      <ProjectPreview resumeInfo={resumeInfo}/>
      <EducationPreview resumeInfo={resumeInfo} />
      <SkillsPreview resumeInfo={resumeInfo} />
    </div>
  );
};

export default ResumePreview;
