import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Rating } from "@smastrom/react-rating";
import { Button } from "../../components/ui/button";
import "@smastrom/react-rating/style.css";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { addNewSkillsDetails } from "../../service/resumeService";

const Skills = ({ resumeId, enableNext }) => {

  const [loading,setLoading] = useState(false);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [skillsList, setSkillsList] = useState([
    {
      name: "",
      rating: 0,
    },
  ]);

  const [errors, setErrors] = useState([]);

  useEffect(() => {
    // Set default values from resumeInfo.skills on initial load
    if (resumeInfo?.skills?.length > 0) {
      setSkillsList(resumeInfo.skills);
    }
  }, [resumeInfo]);

  const addNewSkills = () => {
    setSkillsList([
      ...skillsList,
      {
        name: "",
        rating: 0,
      },
    ]);
  };

  const removeSkills = () => {
    setSkillsList((skillsList) => skillsList.slice(0, -1));
  };

  const validateForm = () => {
    const newErrors = [];
    skillsList.forEach((item, index) => {
      const error = {};

      // Validate Skill Name (required)
      if (!item.name) {
        error.name = "Skill name is required.";
      }

      // Validate Rating (should be greater than 0)
      if (item.rating <= 0) {
        error.rating = "Rating is required and should be greater than 0.";
      }

      if (Object.keys(error).length > 0) {
        newErrors[index] = error;
      }
    });

    setErrors(newErrors);
    return newErrors.every((error) => Object.keys(error).length === 0);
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
     
     await addNewSkillsDetails(resumeId, skillsList);
      
      
      toast.success("Added successfully!", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
      setLoading(false);
      enableNext(true);

    } catch (error) {
      setLoading(false)
      enableNext(false);
      
      toast.error("Error occurred while updating skills", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
    }
  };

  const handleChange = (index, name, value) => {
    const newEntries = skillsList.slice();
    newEntries[index][name] = value;
    setSkillsList(newEntries);

    // Update resumeInfo.skills every time skillsList changes
    setResumeInfo({
      ...resumeInfo,
      skills: newEntries,
    });
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
        <h2 className="font-bold text-lg">Skills</h2>
        <p className="text-sm">Add your skills</p>
        <div>
          {skillsList.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center gap-2 border rounded-lg p-3 mb-2"
            >
              <div className="w-full">
                <label className="text-xs">Name</label>
                <Input
                  className="w-full mt-1 dark:border-1 dark:border-gray-500"
                  value={item.name}
                  onChange={(e) => handleChange(index, "name", e.target.value)}
                />
                {errors[index]?.name && (
                  <p className="text-red-500 text-xs">{errors[index].name}</p>
                )}
              </div>
              <div>
                <label className="text-xs">Rating</label>
                <Rating
                  style={{ maxWidth: 120 }}
                  value={item.rating}
                  onChange={(v) => handleChange(index, "rating", v)}
                />
                {errors[index]?.rating && (
                  <p className="text-red-500 text-xs">{errors[index].rating}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row  flex-wrap justify-between mt-3">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant="outline"
              className="m-1 text-violet-600 hover:bg-violet-100 hover:text-violet-700 dark:text-violet-300 dark:hover:bg-gray-800"
              onClick={addNewSkills}
            >
              + Add New Skill
            </Button>
            <Button
              variant="outline"
              onClick={removeSkills}
              className="m-1 hover:bg-violet-100 hover:text-violet-700 dark:text-violet-300 dark:hover:bg-gray-800 text-violet-600"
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

export default Skills;
