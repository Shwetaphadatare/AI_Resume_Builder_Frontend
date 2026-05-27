import React, { useContext, useState } from "react";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { toast } from "sonner";
import { addPersonalDetails } from "../../service/resumeService";
import { Loader2 } from "lucide-react";

const PersonalDetail = ({ enableNext, resumeId }) => {
  const [loading, setLoading] = useState(false);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);

  const safeResumeInfo = resumeInfo || {
    firstName: "",
    lastName: "",
    jobTitle: "",
    address: "",
    phone: "",
    email: "",
  };

  const [errors, setErrors] = useState({});

  if (resumeInfo?.firstName) {
    enableNext(true);
  }

  const validate = () => {
    const newErrors = {};

    if (!safeResumeInfo.firstName.trim()) {
      newErrors.firstName = "First Name is required.";
    } else if (!/^[a-zA-Z]+$/.test(safeResumeInfo.firstName.trim())) {
      newErrors.firstName = "First Name should only contain alphabets.";
    }
    if (!safeResumeInfo.lastName.trim()) {
      newErrors.lastName = "Last Name is required.";
    } else if (!/^[a-zA-Z]+$/.test(safeResumeInfo.lastName.trim())) {
      newErrors.lastName = "Last Name should only contain alphabets.";
    }

    if (!safeResumeInfo.jobTitle.trim()) {
      newErrors.jobTitle = "Job Title is required.";
    } else if (!/^[a-zA-Z\s]+$/.test(safeResumeInfo.jobTitle.trim())) {
      newErrors.jobTitle =
        "Job Title should only contain alphabets and spaces.";
    }

    if (!safeResumeInfo.phone.trim()) {
      newErrors.phone = "Phone is required.";
    } else if (!/^\d{10}$/.test(safeResumeInfo.phone.trim())) {
      newErrors.phone = "Phone number should be exactly 10 digits.";
    }

    if (!safeResumeInfo.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(safeResumeInfo.email.trim())) {
      newErrors.email = "Email is not in valid format.";
    }

    if (!safeResumeInfo.address.trim()) {
      newErrors.address = "Address is required.";
    } else if (safeResumeInfo.address.trim().length < 5) {
      newErrors.address = "Address should be at least 5 characters long.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    enableNext(false);
    const { name, value } = e.target;
   
    setResumeInfo({
      ...resumeInfo,
      [name]: value,
    });
  };

  const onSave = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      const data = {
        firstName: safeResumeInfo.firstName,
        lastName: safeResumeInfo.lastName,
        jobTitle: safeResumeInfo.jobTitle,
        address: safeResumeInfo.address,
        phone: safeResumeInfo.phone,
        email: safeResumeInfo.email,
      };

      const response = await addPersonalDetails(resumeId, data);

      toast.success("Updated Successfully!", {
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
      toast.error("Error updating!", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
    }
  };

  return (
    <div className="p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
      <h2 className="font-bold text-lg">Personal Detail</h2>
      <p className="text-sm">Get started with the basic information</p>

      <form onSubmit={onSave}>
        <div className="grid grid-cols-2 mt-5 gap-3">
          <div>
            <label className="text-sm" htmlFor="firstName">
              First Name
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="firstName"
              value={safeResumeInfo.firstName}
              onChange={handleInputChange}
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="text-sm" htmlFor="lastName">
              Last Name
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="lastName"
              value={safeResumeInfo.lastName}
              onChange={handleInputChange}
            />
            {errors.lastName && (
              <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
            )}
          </div>

          <div className="col-span-2">
            <label className="text-sm" htmlFor="jobTitle">
              Job Title
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="jobTitle"
              value={safeResumeInfo.jobTitle}
              onChange={handleInputChange}
            />
            {errors.jobTitle && (
              <p className="text-red-500 text-xs mt-1">{errors.jobTitle}</p>
            )}
          </div>

          <div className="col-span-2">
            <label className="text-sm" htmlFor="address">
              Address
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="address"
              value={safeResumeInfo.address}
              onChange={handleInputChange}
            />
            {errors.address && (
              <p className="text-red-500 text-xs mt-1">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="text-sm" htmlFor="phone">
              Phone
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="phone"
              value={safeResumeInfo.phone}
              onChange={handleInputChange}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="text-sm" htmlFor="email">
              Email
            </label>
            <Input
              className="mt-1 dark:border-1 dark:border-gray-500"
              name="email"
              value={safeResumeInfo.email}
              onChange={handleInputChange}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="mt-3 flex justify-end">
          <Button
            type="submit"
            className="dark:text-white bg-violet-500 hover:bg-violet-600 focus:outline-none focus:ring-0"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PersonalDetail;
