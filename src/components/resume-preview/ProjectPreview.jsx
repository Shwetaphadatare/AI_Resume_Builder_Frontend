import React from "react";

const ProjectPreview = ({ resumeInfo }) => {
  const projects = resumeInfo?.projects || [];
  if (projects.length === 0) {
    return null; 
  }
  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: resumeInfo?.themeColor,
        }}
      >
        Projects
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      ></hr>
      {projects.length === 0
        ? null 
        : projects.map((projects, index) => (
            <div key={index} className="my-5">
              <h2
                className="text-sm font-bold capitalize"
                style={{
                  color: resumeInfo?.themeColor, // Dynamic color for theme
                }}
              >
                {projects?.title}
              </h2>

              <div
                className="text-xs my-2"
                dangerouslySetInnerHTML={{ __html: projects?.desc }}
              ></div>
            </div>
          ))}
    </div>
  );
};

export default ProjectPreview;
