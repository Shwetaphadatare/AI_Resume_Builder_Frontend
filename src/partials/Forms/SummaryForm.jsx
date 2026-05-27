import React, { useContext, useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import { Brain, Loader, Loader2 } from "lucide-react";
import { AIchatSession } from "../../service/gemini";
import { addProfileSummary } from "../../service/resumeService";

const prompt =
  "Job Title {jobtitle}, Depends on job title give me summary for my resume within 3-4 lines in JSON format with field experience level and summary with experience level for fresher, mid-level, experienced like [{experienceLevel:fresher, summary:dfnkgkhjgk}, {experienceLevel:mid-level, summary:dgjsbdjghjdh}, {experienceLevel:experienced, summary:bfgjhdsgkjh}]";

const SummaryForm = ({ resumeId, enableNext }) => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [aiGeneratedSummaryList, setAiGeneratedSummaryList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);

  const handleInputChange = (e) => {
    enableNext(false);
    const { name, value } = e.target;
    setResumeInfo({
      ...resumeInfo,
      [name]: value,
    });
  };

  const GenerateSummaryFromAi = async () => {
    setLoading(true);
    const PROMPT = prompt.replace("{jobtitle}", resumeInfo?.jobTitle);
    const result = await AIchatSession.sendMessage(PROMPT);
    const parsedResponse = JSON.parse(result.response.text());
    setAiGeneratedSummaryList(parsedResponse);
    setLoading(false);
  };

  const onSave = async (e) => {
    setLoadingSave(true);
    e.preventDefault();

    try {
    
      await addProfileSummary(resumeId, resumeInfo.summary);

      enableNext(true);
      setLoadingSave(false);

      toast.success("Updated successfully!", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
    } catch (error) {

      setLoadingSave(false);
      toast.error("Error updating summary", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
     
    }
  };

  // Handle when a user clicks on a suggested summary
  const handleSummaryClick = (summaryText) => {
    setResumeInfo({
      ...resumeInfo,
      summary: summaryText,
    });
  };

  return (
    <div className="p-5 shadow-lg rounded-lg border-t-violet-500 border-t-4 mt-10">
      <h2 className="font-bold text-lg">Summary</h2>
      <p className="text-sm">Add summary for your job title</p>
      <form className="mt-7" onSubmit={onSave}>
        <div className="flex justify-between items-end">
          <label className="text-sm font-bold">Add Summary</label>
          <Button
            type="button"
            className="dark:bg-gray-800 dark:hover:border-violet-500 dark:text-white dark:border-gray-600 bg-white flex gap-2 text-xs text-violet-500 focus:ring-violet-500 border-1 border-violet-600 active:border-violet-600 rounded-sm hover:bg-white hover:border-violet-700"
            size="sm"
            onClick={GenerateSummaryFromAi}
          >
            <Brain className="w-4 h-4" />
            Generate from AI
          </Button>
        </div>
        <Textarea
          className="mt-5 text-sm dark:border-1 dark:border-gray-500"
          required
          name="summary"
          value={resumeInfo?.summary || ""}
          onChange={handleInputChange}
        />

        <div className="mt-2 flex justify-end">
          <Button
            type="submit"
            className="dark:text-white bg-violet-500 hover:bg-violet-600"
          >
            {loadingSave ? <Loader2 className="animate-spin" /> : "Save"}
          </Button>
        </div>
      </form>

      {loading && (
        <div className="text-center text-lg">
          <Loader className="animate-spin" />
        </div>
      )}

      {aiGeneratedSummaryList.length > 0 && (
        <div>
          <h2 className="font-bold text-lg">Suggestions</h2>
          {aiGeneratedSummaryList.map((item, index) => (
            <div
              key={index}
              className="mt-2 p-3 shadow-md text-gray-900 dark:text-gray-100 dark:hover:text-gray-600 hover:bg-indigo-50"
              onClick={() => handleSummaryClick(item.summary)} 
            >
              <h2 className="font-bold my-1 dark:text-violet-400 text-violet-600 capitalize">
                Level: {item?.experienceLevel}
              </h2>
              <p className="text-sm font-medium">{item?.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SummaryForm;
