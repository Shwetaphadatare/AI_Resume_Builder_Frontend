import React from "react";

const ExperiencePreview = ({ resumeInfo }) => {
  const experiences = resumeInfo?.experiences || [];
  if (experiences.length === 0) {
    return null; // If there are no experiences, don't render anything
  }
  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: resumeInfo?.themeColor,
        }}
      >
        Professional Experience
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      ></hr>
      {experiences.length === 0
        ? null // Optional: show a message if no experiences are available
        : experiences.map((experience, index) => (
            <div key={index} className="my-5">
              <h2
                className="text-sm font-bold capitalize"
                style={{
                  color: resumeInfo?.themeColor, // Dynamic color for theme
                }}
              >
                {experience?.title}
              </h2>
              <h3 className="text-xs flex justify-between flex-wrap capitalize">
                {experience?.companyName} - {experience?.city},{" "}
                {experience?.state}
                {experience?.startDate && (
                  <span>
                    {new Date(experience.startDate).toLocaleDateString()}{" "}
                    {experience?.isPresent
                      ? " - Present"
                      : ` - ${new Date(
                          experience?.endDate
                        ).toLocaleDateString()}`}
                  </span>
                )}
              </h3>

              <div
                className="text-xs my-2"
                dangerouslySetInnerHTML={{ __html: experience?.workSummary }}
              ></div>
            </div>
          ))}
    </div>
  );
};

export default ExperiencePreview;
