import React, { useContext, useEffect, useState } from "react";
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
import { Button } from "../ui/button";
import { Brain, Loader } from "lucide-react";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import { AIchatSession } from "../../service/gemini";

const PROMPT =
  "Provide a summary of the {positionTitle} role in 5 bullet points, formatted as a single HTML unordered list (<ul>) with each point inside a <li>, and return the output as a single string without splitting it into an array or using curly braces or without any accessing variable";
const RichtextEditor = ({ onRichTextEditorChange, index }) => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [value, setValue] = useState(
    resumeInfo?.experiences[index]?.workSummary || ""
  );

  const [loading, setLoading] = useState(false);

  const GenerateSummaryFromAi = async () => {
    try {
      setLoading(true);
      if (!resumeInfo.experiences[index].title) {
        toast("Please add position title");
        return;
      }
      const title = resumeInfo?.experiences[index].title;
      const prompt = PROMPT.replace("{positionTitle}", title);

      const result = await AIchatSession.sendMessage(prompt);

      const res = result.response.text();
      const res1 = res.replace(/^"|"$/g, "");
      const res2 = res1.replace(/[\[\]"]/g, "");
     
      setValue(res2);
      setLoading(false);
      onRichTextEditorChange({ target: { value: res2 } });
    } catch (error) {
      setLoading(false);
    
    }
  };

  return (
    <div>
      <div className="flex justify-between my-2">
        <label className="text-xs"> Summary</label>
        <Button
          onClick={GenerateSummaryFromAi}
          className="flex gap-2 hover:bg-violet-50 bg-white border-violet-600 border-1 text-violet-600 hover:border-violet-800"
          size="sm"
        >
          {loading ? (
            <Loader className="animate-spin" />
          ) : (
            <>
              <Brain className="text-[8px] md:text-xs h-4 w-4"></Brain>
              Generate from AI
            </>
          )}
        </Button>
      </div>

      <EditorProvider>
        <Editor
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onRichTextEditorChange(e);
          }}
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
    </div>
  );
};

export default RichtextEditor;
