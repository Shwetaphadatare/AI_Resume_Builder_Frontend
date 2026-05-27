import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import {
  BtnBold,
  BtnBulletList,
  BtnClearFormatting,
  BtnItalic,
  BtnLink,
  BtnNumberedList,
  BtnStrikeThrough,
  BtnStyles,
  BtnUnderline,
  Editor,
  EditorProvider,
  HtmlButton,
  Separator,
  Toolbar,
} from "react-simple-wysiwyg";
import { addNewProjectDetails } from "../../service/resumeService";
import { Loader2 } from "lucide-react";

const formfield = {
  title: "",
  desc: "",
};

const ProjectForm = ({ resumeId, enableNext }) => {

  const [projectList, setProjectList] = useState([formfield]);
  const [errors, setErrors] = useState([]);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [loading,setLoading] = useState(false);

  useEffect(() => {
    if (resumeInfo?.projects?.length > 0) {
      setProjectList(resumeInfo.projects);
    }
  }, [resumeInfo]);

  const AddNewProject = () => {
    setProjectList([...projectList, formfield]);
  };

  const RemoveProject = () => {
    setProjectList((projectList) => projectList.slice(0, -1));
  };

  const validateForm = () => {
    const newErrors = [];

    projectList.forEach((item, index) => {
      // Validate Project Title
      if (!/^[a-zA-Z\s]+$/.test(item.title)) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].title =
          "Project Title should only contain alphabets and spaces.";
      }

      // Validate (Description)
      if (!item.desc || item.desc.trim() === "") {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].desc = "Project description is required.";
      }
    });

    setErrors(newErrors);
    return newErrors.every((error) => Object.keys(error).length === 0);
  };

  const handleChange = (index, event) => {
    const newEntries = [...projectList];
    const { name, value } = event.target;

    newEntries[index] = {
      ...newEntries[index],
      [name]: value,
    };

    setProjectList(newEntries);
    setResumeInfo((prevState) => ({
      ...prevState,
      projects: newEntries,
    }));
  };

  const handleRichTextEditor = (value, index) => {
    const newEntries = [...projectList];
    newEntries[index] = {
      ...newEntries[index],
      desc: value, // Update the desc value from the RichtextEditor
    };
    setProjectList(newEntries);

    setResumeInfo((prevState) => ({
      ...prevState,
      projects: newEntries, // Update the projects in resumeInfo context
    }));
  };

  const onSave = async () => {

    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
      
      return;
    }

    try {
      setLoading(true)
      
      await addNewProjectDetails(resumeId,projectList);
      
      toast.success("Project updated successfully!", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
      setLoading(false)
      enableNext(true);
    } catch (error) {

      setLoading(false)
      
      toast.error("Error updating Project!", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
      console.error("Error while updating Project", error);
    }
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
        <h2 className="font-bold text-lg">Projects</h2>
        <p className="text-sm">Add your project details</p>
        <div>
          {projectList.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                <div>
                  <label className="text-xs">Project Title</label>
                  <Input
                    name="title"
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    onChange={(event) => handleChange(index, event)}
                    value={item?.title || ""}
                  />
                  {errors[index]?.title && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].title}
                    </p>
                  )}
                </div>

                <div className="col-span-2">
                  <EditorProvider>
                    <Editor
                      value={item.desc || ""}
                      onChange={(e) =>
                        handleRichTextEditor(e.target.value, index)
                      } // Update desc value on change
                    >
                      <Toolbar>
                        <BtnBold />
                        <BtnItalic />
                        <BtnUnderline />
                        <BtnStrikeThrough />
                        <Separator />
                        <BtnNumberedList />
                        <BtnBulletList />
                        <Separator />
                        <BtnLink />
                      </Toolbar>
                    </Editor>
                  </EditorProvider>

                  {errors[index]?.desc && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].desc}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between flex-wrap">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={AddNewProject}
              className="m-1 text-violet-600 hover:text-violet-700 hover:bg-violet-50 hover:border-violet-500 dark:text-gray-100 dark:border-gray-400 dark:hover:bg-gray-800"
            >
              + Add More Projects
            </Button>
            <Button
              variant="outline"
              onClick={RemoveProject}
              className="m-1 text-violet-600 hover:text-violet-700 hover:bg-violet-50 hover:border-violet-500 dark:text-gray-100 dark:hover:bg-gray-800 dark:border-gray-400"
            >
              - Remove
            </Button>
          </div>

          <Button
            className="m-1 dark:text-white bg-violet-600 hover:bg-violet-700"
            onClick={onSave}
          >
          {loading?<Loader2 className="animate-spin"/>:"Save"}
            
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectForm;
