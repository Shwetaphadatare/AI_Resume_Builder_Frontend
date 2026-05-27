import axios from "axios";

const base_url ="https://ai-resume-builder-backend-uh4g.onrender.com/api/v1";

const getAllResumesOfUser = async (userId) => {
  try {
    const response = await axios.get(`${base_url}/resume/get-resume/` + userId);
    return response;
  } catch (error) {
    throw error;
  }
};

const createNewResume = async (body) => {
  try {
    const response = await axios.post(`${base_url}/resume/create-resume`, body);
    return response;
  } catch (error) {
    throw error;
  }
};

const getResumeDetailsByID = async (resumeId) => {
  try {
    const response = await axios.get(`${base_url}/resume/` + resumeId);
    return response;
  } catch (error) {
    throw error;
  }
};

const deleteResumeByID = async (resumeId) => {
  try {
    const response = await axios.delete(
      `${base_url}/resume/` + resumeId + "/delete-resume"
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addPersonalDetails = async (resumeId, data) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/${resumeId}/add-personal-details`,
      data
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addProfileSummary = async (resumeId, summary) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/${resumeId}/add-summary`,
      { summary }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addExperience = async (resumeId, experiences) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/` + resumeId + "/add-experience",
      { experiences }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addNewProjectDetails = async (resumeId, projects) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/` + resumeId + "/add-projects",
      { projects }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addNewEducationDetails = async (resumeId, educations) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/${resumeId}/add-education`,
      { educations }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const addNewSkillsDetails = async (resumeId, skills) => {
  try {
    const response = await axios.put(
      `${base_url}/resume/${resumeId}/add-skills`,
      { skills }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

const renameResumeDetail = async (resumeId, resumeTitle) => {
  try {
    const response = await axios.post(
      `${base_url}/resume/` + resumeId + "/rename-resume",
      { resumeTitle }
    );
    return response;
  } catch (error) {
    throw error;
  }
};
const changeThemeColor = async (resumeId, themeColor) => {
  try {
    const response = await axios.post(
      `${base_url}/resume/` + resumeId + "/theme",
      { themeColor }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export {
  getAllResumesOfUser,
  createNewResume,
  getResumeDetailsByID,
  renameResumeDetail,
  deleteResumeByID,
  addPersonalDetails,
  addProfileSummary,
  addExperience,
  addNewProjectDetails,
  addNewEducationDetails,
  addNewSkillsDetails,
  changeThemeColor,
};
