import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { addNewEducationDetails } from "../../service/resumeService";

const Education = ({ resumeId, enableNext }) => {
  const [loading, setLoading] = useState(false);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);

  const [educationalList, setEducationalList] = useState([
    {
      universityName: "",
      degree: "",
      major: "",
      startDate: "",
      endDate: "",
      score: "",
    },
  ]);

  const [errors, setErrors] = useState([]);

  // Set default values for educationalList from resumeInfo on initial load
  useEffect(() => {
    if (resumeInfo?.educations?.length > 0) {
      setEducationalList(resumeInfo.educations);
    }
  }, [resumeInfo]);

  // Add a new education entry
  const AddNewEducation = () => {
    setEducationalList([
      ...educationalList,
      {
        universityName: "",
        degree: "",
        major: "",
        startDate: "",
        endDate: "",
        score: "",
      },
    ]);
  };

  // Remove the last education entry
  const removeEducation = () => {
    setEducationalList((educationalList) => educationalList.slice(0, -1));
  };

  // Validation function
  const validateForm = () => {
    const newErrors = [];

    educationalList.forEach((item, index) => {
      // Validate University Name (Alphabets and spaces only)
      if (!/^[a-zA-Z\s]+$/.test(item.universityName.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].universityName =
          "University Name should only contain alphabets and spaces.";
      }

      // Validate Degree (Alphabets and spaces only)
      if (!/^[a-zA-Z\s]+$/.test(item.degree.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].degree =
          "Degree should only contain alphabets and spaces.";
      }

      // Validate Major (Alphabets and spaces only)
      if (!/^[a-zA-Z\s]+$/.test(item.major.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].major =
          "Major should only contain alphabets and spaces.";
      }

      // Validate Score (Digits and optional dot for decimal numbers)
      if (!/^\d+(\.\d+)?$/.test(item.score.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].score =
          "Score should contain only digits and optional dot (e.g. 8.5).";
      }

      // Validate Start Date and End Date (Required)
      if (!item.startDate) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].startDate = "Start date is required.";
      }
      if (!item.endDate) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].endDate = "End date is required.";
      } else if (new Date(item.startDate) > new Date(item.endDate)) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].endDate = "End date cannot be before start date.";
      }
    });

    setErrors(newErrors);
    return newErrors.every((error) => Object.keys(error).length === 0);
  };

  // Save the education data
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
    
      await addNewEducationDetails(resumeId,educationalList);
  
      enableNext(true);
      toast.success("Added successfully", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
      setLoading(false)
    } catch (error) {
      setLoading(false)
      toast.error("Error while updating the education!", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
    }
  };

  // Handle form field changes
  const handleChange = (event, index) => {
    const newEntries = [...educationalList];
    const { name, value } = event.target;

    newEntries[index] = {
      ...newEntries[index],
      [name]: value,
    };

    setEducationalList(newEntries); // Update local state

    // Sync with resumeInfo education
    setResumeInfo({
      ...resumeInfo,
      educations: newEntries, // Sync the updated educationalList
    });
    
  };

  return (
    <div>
      <div className=" p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
        <h2 className="font-bold text-lg"> Education</h2>
        <p className="text-sm">Add your educational details</p>
        <div>
          {educationalList.map((item, index) => (
            <div
              key={index}
              className="border-1 text-sm grid grid-cols-2 gap-3 p-3 my-5 rounded-lg"
            >
              <div>
                <label>University Name</label>
                <Input
                  name="universityName"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  value={item.universityName || ""} // Set default value from resumeInfo
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.universityName && (
                  <p className="text-red-500 text-xs">
                    {errors[index].universityName}
                  </p>
                )}
              </div>
              <div>
                <label>Degree</label>
                <Input
                  name="degree"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  value={item.degree || ""} // Set default value from resumeInfo
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.degree && (
                  <p className="text-red-500 text-xs">{errors[index].degree}</p>
                )}
              </div>
              <div>
                <label>Major</label>
                <Input
                  name="major"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  value={item.major || ""} // Set default value from resumeInfo
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.major && (
                  <p className="text-red-500 text-xs">{errors[index].major}</p>
                )}
              </div>
              <div>
                <label>Start Date</label>
                <Input
                  type="date"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  name="startDate"
                  value={
                    item?.startDate
                      ? new Date(item.startDate).toISOString().split("T")[0]
                      : ""
                  }
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.startDate && (
                  <p className="text-red-500 text-xs">
                    {errors[index].startDate}
                  </p>
                )}
              </div>
              <div>
                <label>End Date</label>
                <Input
                  type="date"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  name="endDate"
                  value={
                    item?.endDate
                      ? new Date(item.endDate).toISOString().split("T")[0]
                      : ""
                  }
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.endDate && (
                  <p className="text-red-500 text-xs">
                    {errors[index].endDate}
                  </p>
                )}
              </div>
              <div>
                <label>
                  Score{" "}
                  <label className="text-xs dark:text-gray-200 text-gray-700">
                    {" "}
                    (CGPA/Percentage)
                  </label>
                </label>
                <Input
                  name="score"
                  className="mt-1 dark:border-1 dark:border-gray-500"
                  value={item.score || ""} // Set default value from resumeInfo
                  onChange={(e) => handleChange(e, index)}
                />
                {errors[index]?.score && (
                  <p className="text-red-500 text-xs">{errors[index].score}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row flex-wrap justify-between">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={AddNewEducation}
              className="m-1 text-violet-600 hover:text-violet-700 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-gray-800"
            >
              {" "}
              + Add New Education
            </Button>
            <Button
              variant="outline"
              onClick={removeEducation}
              className="m-1 text-violet-600 hover:text-violet-700 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-gray-800"
            >
              {" "}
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

export default Education;
