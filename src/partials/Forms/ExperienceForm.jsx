import React, { useContext, useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import RichtextEditor from "../../components/custom/RichtextEditor";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import { addExperience } from "../../service/resumeService";
import { Loader2 } from "lucide-react";

const formfield = {
  title: "",
  companyName: "",
  city: "",
  state: "",
  startDate: "",
  endDate: "",
  workSummary: "",
  isPresent: false,
};

const ExperienceForm = ({ resumeId, enableNext }) => {
  const [experienceList, setExperienceList] = useState([formfield]);
  const [errors, setErrors] = useState([]);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resumeInfo?.experiences?.length > 0) {
      setExperienceList(resumeInfo.experiences);
    }
  }, [resumeInfo]);

  const AddNewExperience = () => {
    setExperienceList([...experienceList, formfield]);
  };

  const RemoveExperience = () => {
    setExperienceList((experienceList) => experienceList.slice(0, -1));
  };

  const validateForm = () => {
    const newErrors = [];

    experienceList.forEach((item, index) => {
      // Validate Position Title
      if (!/^[a-zA-Z\s]+$/.test(item.title.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].title =
          "Position Title should only contain alphabets and spaces.";
      }
      // Validate company name
      if (!item.companyName.trim()) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].companyName = "companyName is required";
      }

      // Validate City
      if (!/^[a-zA-Z\s]+$/.test(item.city.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].city =
          "City should only contain alphabets and spaces.";
      }

      // Validate State
      if (!/^[a-zA-Z\s]+$/.test(item.state.trim())) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].state =
          "State should only contain alphabets and spaces.";
      }

      // Validate Work Summary (Description)
      if (!item.workSummary.trim()) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].workSummary = "Work Summary is required.";
      }

      // Validate Start Date and End Date
      if (!item.startDate) {
        newErrors[index] = newErrors[index] || {};
        newErrors[index].startDate = "Start date is required.";
      }
      // if (!item.endDate) {
      //   newErrors[index] = newErrors[index] || {};
      //   newErrors[index].endDate = "End date is required.";
      // } else if (new Date(item.startDate) > new Date(item.endDate)) {
      //   newErrors[index] = newErrors[index] || {};
      //   newErrors[index].endDate = "End date cannot be before start date.";
      // }

      // ✅ Only validate endDate if not Present
      if (!item.isPresent) {
        if (!item.endDate) {
          newErrors[index] = newErrors[index] || {};
          newErrors[index].endDate = "End date is required.";
        } else if (new Date(item.startDate) > new Date(item.endDate)) {
          newErrors[index] = newErrors[index] || {};
          newErrors[index].endDate = "End date cannot be before start date.";
        }
      }
    });

    setErrors(newErrors);
    return newErrors.every((error) => Object.keys(error).length === 0);
  };

  // const handleChange = (index, event) => {
  //   const newEntries = [...experienceList];
  //   const { name, value } = event.target;

  //   newEntries[index] = {
  //     ...newEntries[index],
  //     [name]: value,
  //   };

  //   setExperienceList(newEntries);
  //   setResumeInfo((prevState) => ({
  //     ...prevState,
  //     experiences: newEntries,
  //   }));
  // };

  const handleChange = (index, event) => {
    const newEntries = [...experienceList];
    const { name, value } = event.target;

    // ✅ Handle "Present" checkbox
    if (name === "isPresent") {
      newEntries[index] = {
        ...newEntries[index],
        isPresent: value, // true or false
      };

      // If Present is checked → clear endDate
      if (value === true) {
        newEntries[index].endDate = "";
      }
    } else {
      newEntries[index] = {
        ...newEntries[index],
        [name]: value,
      };
    }

    setExperienceList(newEntries);
    setResumeInfo((prevState) => ({
      ...prevState,
      experiences: newEntries,
    }));
  };

  const handleRichTextEditor = (value, name, index) => {
    const newEntries = [...experienceList];
   
    newEntries[index] = {
      ...newEntries[index],
      [name]: value.target.value,
    };

    setExperienceList(newEntries);

    setResumeInfo((prevState) => ({
      ...prevState,
      experiences: newEntries,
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
      setLoading(true);
     
    

      await addExperience(resumeId, experienceList);

      toast.success("Experience updated successfully!", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });

      enableNext(true);
      setLoading(false);
    } catch (error) {
      setLoading(false);
  

      toast.error("Error updating experience!", {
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
      <div className="p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
        <h2 className="font-bold text-lg">Professional Experience</h2>
        <p className="text-sm">Add your previous job experience</p>
        <div>
          {experienceList.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                <div>
                  <label className="text-xs">Position Title</label>
                  <Input
                    name="title"
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={item?.title || ""}
                  />
                  {errors[index]?.title && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].title}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs">Company Name</label>
                  <Input
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    name="companyName"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={item?.companyName || ""}
                  />
                  {errors[index]?.companyName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].companyName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs">City</label>
                  <Input
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    name="city"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={item?.city || ""}
                  />
                  {errors[index]?.city && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].city}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs">State</label>
                  <Input
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    name="state"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={item?.state || ""}
                  />
                  {errors[index]?.state && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].state}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs">Start Date</label>
                  <Input
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    type="date"
                    name="startDate"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={
                      item?.startDate
                        ? new Date(item.startDate).toISOString().split("T")[0]
                        : ""
                    }
                  />
                  {errors[index]?.startDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].startDate}
                    </p>
                  )}
                </div>
                <div>
                  {/* <label className="text-xs">End Date</label>
                  <Input
                    className="mt-1 dark:border-1 dark:border-gray-500"
                    type="date"
                    name="endDate"
                    onChange={(event) => handleChange(index, event)}
                    defaultValue={
                      item?.endDate
                        ? new Date(item.endDate).toISOString().split("T")[0]
                        : ""
                    }
                  />
                  {errors[index]?.endDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].endDate}
                    </p>
                  )} */}

                  <label className="text-xs">End Date</label>

                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      className="dark:border-1 dark:border-gray-500"
                      type="date"
                      name="endDate"
                      disabled={item?.isPresent} // disable if "Present" is checked
                      onChange={(event) => handleChange(index, event)}
                      value={
                        item?.isPresent
                          ? "" // clear if present
                          : item?.endDate
                          ? new Date(item.endDate).toISOString().split("T")[0]
                          : ""
                      }
                    />
                    <label className="flex items-center text-xs gap-1">
                      <input
                        type="checkbox"
                        checked={item?.isPresent || false}
                        onChange={(e) =>
                          handleChange(index, {
                            target: {
                              name: "isPresent",
                              value: e.target.checked,
                            },
                          })
                        }
                      />
                      Present
                    </label>
                  </div>

                  {errors[index]?.endDate && !item?.isPresent && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].endDate}
                    </p>
                  )}
                </div>
                <div className="col-span-2">
                  <RichtextEditor
                    index={index}
                    onRichTextEditorChange={(value) =>
                      handleRichTextEditor(value, "workSummary", index)
                    }
                  />
                  {errors[index]?.workSummary && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[index].workSummary}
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
              onClick={AddNewExperience}
              className="m-1 text-violet-600 hover:text-white hover:bg-violet-500 hover:border-0 hover:outline-0 dark:text-gray-100 dark:border-gray-400 dark:hover:bg-gray-800"
            >
              + Add More Experience
            </Button>
            <Button
              variant="outline"
              onClick={RemoveExperience}
              className=" m-1 text-violet-600 hover:bg-violet-500 hover:text-white hover:outline-0 hover:border-0 dark:text-gray-100 dark:hover:bg-gray-800 dark:border-gray-400"
            >
              - Remove
            </Button>
          </div>

          <Button
            className="m-1 dark:text-white bg-violet-600 hover:bg-violet-700"
            onClick={onSave}
          >
            {loading ? <Loader2 className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceForm;
