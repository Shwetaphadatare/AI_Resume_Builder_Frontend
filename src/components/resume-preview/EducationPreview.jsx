import React from "react";

const EducationPreview = ({ resumeInfo }) => {
  if (resumeInfo?.educations.length === 0) {
    return null; // If there are no experiences, don't render anything
  }

  return (
    <div className="my-6 no-break content">
   
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: resumeInfo?.themeColor,
        }}
      >
        Education
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      ></hr>

      {resumeInfo?.educations?.map((education, index) => (
        <div key={index} className="my-5">
          <h2
            className="text-sm font-bold capitalize"
            style={{
              color: resumeInfo?.themeColor,
            }}
          >
            {education.universityName}
          </h2>
          <h2 className="text-xs capitalize flex flex-wrap justify-between">
            {education?.degree} in {education?.major}
            <span className="font-normal text-xs">
              {new Date(education?.startDate).toLocaleDateString()} -{" "}
              {new Date(education?.endDate).toLocaleDateString()}{" "}
            </span>
          </h2>
          <p className="text-xs my-2">CGPA/Percentage - {education?.score}</p>
        </div>
      ))}
    </div>
  );
};

export default EducationPreview;
