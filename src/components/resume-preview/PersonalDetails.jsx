import { Mail, MapPin, Phone } from "lucide-react";
import React from "react";

const PersonalDetails = ({ resumeInfo }) => {

 
  return (
    <div>
      <h2
        style={{ color: resumeInfo?.themeColor }}
        className="font-bold text-xl text-center capitalize"
      >
        {resumeInfo?.firstName} {resumeInfo?.lastName}
      </h2>
      <h2 className="text-center text-sm font-medium capitalize">
        {resumeInfo?.jobTitle}
      </h2>
      <div className="flex items-center justify-center gap-1">
        <h2 className="text-center flex  font-normal text-xs  capitalize">
          {resumeInfo?.address ? (
            <MapPin
              size={13}
              style={{
                color: resumeInfo?.themeColor,
              }}
            />
          ) : (
            ""
          )}

          {resumeInfo?.address}
        </h2>
      </div>

      <div className="flex justify-between items-center gap-1 flex-wrap">
        <div className="flex items-center flex-wrap gap-2">
          <h2
            className="font-normal text-xs flex gap-1"
            style={{
              color: resumeInfo?.themeColor,
            }}
          >
            {resumeInfo?.email ? (
              <Mail
                size={15}
                style={{
                  color: resumeInfo?.themeColor,
                }}
              />
            ) : (
              ""
            )}

            {resumeInfo?.email}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <h2
            className="font-normal text-xs flex gap-1"
            style={{
              color: resumeInfo?.themeColor,
            }}
          >
            {resumeInfo?.phone ? (
              <Phone
                size={15}
                style={{
                  color: resumeInfo?.themeColor,
                }}
              />
            ) : (
              ""
            )}

            {resumeInfo?.phone}
          </h2>
        </div>
      </div>
      <hr
        className="border-[1.5px] my-2"
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      ></hr>
    </div>
  );
};

export default PersonalDetails;
