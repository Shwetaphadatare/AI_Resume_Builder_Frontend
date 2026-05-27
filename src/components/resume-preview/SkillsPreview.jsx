import { StarIcon } from "lucide-react";
import React from "react";

const SkillsPreview = ({ resumeInfo }) => {
  if (resumeInfo?.skills.length === 0) {
    return null; // If there are no experiences, don't render anything
  }

  return (
    <div className="my-6 skills-preview">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: resumeInfo?.themeColor,
        }}
      >
        Skills
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      ></hr>
      <div className="grid grid-cols-2 gap-3 my-4">
        {resumeInfo?.skills.map((skill, index) => (
          <div key={index} className="flex items-center flex-wrap justify-between gap-4">
            <h2 className="text-xs capitalize">{skill.name}</h2>
            <div className="flex items-center">
              {Array.from({ length: skill?.rating }, (_, i) => (
                <StarIcon
                  key={i}
                  className=""
                  size={12}
                  style={{
                    color: resumeInfo?.themeColor,
                  }}
                  fill={resumeInfo?.themeColor}
                />
              ))}
            </div>
            {/* <div className="h-2 bg-gray-200 w-[120px] skill-bar">
              <div
                className="h-2 "
                style={{
                  backgroundColor: resumeInfo?.themeColor,
                  width: skill?.rating * 20 + "%",
                }}
              ></div>
            </div> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsPreview;
