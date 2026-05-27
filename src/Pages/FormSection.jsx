import React, { useContext, useState } from "react";
import { Button } from "../components/ui/button";
import PersonalDetail from "../partials/Forms/PersonalDetail";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import SummaryForm from "../partials/Forms/SummaryForm";
import ExperienceForm from "../partials/Forms/ExperienceForm";
import Education from "../partials/Forms/Education";
import Skills from "../partials/Forms/Skills";
import { Popover } from "../components/ui/popover";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "sonner";
import { ResumeInfoContext } from "../context/ResumeInfoContext";
import { Navigate } from "react-router-dom";
import ProjectForm from "../partials/Forms/ProjectForm";
import { changeThemeColor } from "../service/resumeService";

const FormSection = ({ resumeId }) => {
  const [activeFormIndex, setActiveFormIndex] = useState(1);
  const [enableNext, setEnableNext] = useState(false);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const colors = [
    "#E52B50",
    "blue",
    "#FEBE10",
    "#006A4E",
    "#1CAC78",
    "gray",
    "black",
    "#33006F",
    "#ff5733",
    "#0066b2",
    "#318CE7",
    "#13274F",
    "#ffffff",
  ];

  const setColor = async (color) => {
    try {
      const themeColor = color;

      
      setResumeInfo({
        ...resumeInfo,
        themeColor: color,
      });

      await changeThemeColor(resumeId,themeColor);

      toast.success("Theme set", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
    } catch (error) {
    
      toast.error("Error to update theme", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
    }
  };

  return (
    <div>
      <div className="dark:bg-gray-900 flex justify-between items-center">
        <Popover>
          <PopoverTrigger
            className=" border-0 outline-0 hover:bg-white flex items-center gap-2 py-2 px-4 rounded-lg text-sm bg-gradient-to-r from-pink-400 to-indigo-400 text-white hover:bg-gradient-to-r hover:from-pink-400 hover:to-purple-400"
            size="sm"
          >
            <LayoutGrid className="text-xs"></LayoutGrid>
            <label className="font-medium">Theme</label>
            <PopoverContent
              className="dark:bg-gray-300"
              style={{
                width: "200px",
              }}
            >
              <div className="grid grid-cols-6 gap-x-0 gap-y-1">
                {colors?.map((color, index) => {
                  return (
                    <div
                      key={index}
                      style={{
                        width: "15px",
                        height: "15px",
                        backgroundColor: color,
                      }}
                      onClick={() => setColor(color)}
                    ></div>
                  );
                })}
              </div>
            </PopoverContent>
          </PopoverTrigger>
        </Popover>
        <div className="flex gap-2">
          {activeFormIndex > 1 && (
            <Button
              size="sm"
              onClick={() => setActiveFormIndex(activeFormIndex - 1)}
              className="dark:text-white bg-violet-500 hover:bg-violet-600"
            >
              {" "}
              <ArrowLeft></ArrowLeft>
            </Button>
          )}
          <Button
            className="flex gap-2 dark:text-white bg-violet-500 hover:bg-violet-600"
            size="sm"
            onClick={() => setActiveFormIndex(activeFormIndex + 1)}
            disabled={!enableNext}
          >
            Next <ArrowRight></ArrowRight>
          </Button>
        </div>
      </div>
      {activeFormIndex === 1 ? (
        <PersonalDetail
          resumeId={resumeId}
          enableNext={(v) => setEnableNext(v)}
        />
      ) : null}
      {activeFormIndex === 2 ? (
        <SummaryForm resumeId={resumeId} enableNext={(v) => setEnableNext(v)} />
      ) : null}
      {activeFormIndex === 3 ? (
        <ExperienceForm
          resumeId={resumeId}
          enableNext={(v) => setEnableNext(v)}
        />
      ) : null}
      {activeFormIndex === 4 ? (
        <ProjectForm resumeId={resumeId} enableNext={(v) => setEnableNext(v)} />
      ) : null}
      {activeFormIndex === 5 ? (
        <Education resumeId={resumeId} enableNext={(v) => setEnableNext(v)} />
      ) : null}
      {activeFormIndex === 6 ? (
        <Skills resumeId={resumeId} enableNext={(v) => setEnableNext(v)} />
      ) : null}
      {activeFormIndex === 7 ? (
        <Navigate to={"/my-resume/" + resumeId + "/view"} />
      ) : null}
    </div>
  );
};

export default FormSection;
