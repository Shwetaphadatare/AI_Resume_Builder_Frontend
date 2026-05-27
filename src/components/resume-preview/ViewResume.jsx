import React, { useState, useEffect } from "react";
import ResumePreview from "../../Pages/ResumePreview";
import { Button } from "../ui/button";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowBigLeft, Loader2 } from "lucide-react";
import { RWebShare } from "react-web-share";
import { getResumeDetailsByID } from "../../service/resumeService";

const ViewResume = () => {
  const params = useParams();
  const [resumeInfo, setResumeInfo] = useState();
const [loading,setLoading] = useState(false);
  useEffect(() => {
    getResumeDetails();

  }, []);

  const getResumeDetails = async () => {
    try {
      setLoading(true);
      const response = await getResumeDetailsByID(params.resumeId);
     
      setResumeInfo(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error("Error to load resume details!");
    }
  };

  const handleDownload = () => {
    const printContent = document.getElementById("print-area").innerHTML;

    // Open a new window for printing
    const printWindow = window.open("", "_blank");

    // Get the styles from the current document
    const styles = Array.from(document.styleSheets)
      .map((sheet) => {
        try {
          if (sheet.cssRules) {
            return Array.from(sheet.cssRules)
              .map((rule) => rule.cssText)
              .join("");
          }
          return "";
        } catch (e) {
          return ""; // In case of cross-origin stylesheets or inaccessible stylesheets
        }
      })
      .join("");

    // Write the content and styles into the new print window
    printWindow.document.write(`
    <html>
      <head>
        <title>Print Resume</title>
        <style>
          ${styles}  /* Add all the styles from the current page */
        </style>
      </head>
      <body>
        ${printContent}
      </body>
    </html>
  `);

    printWindow.document.close(); // Necessary for IE <= 10
    printWindow.print(); // Trigger the print dialog
    printWindow.close(); // Close the print window after printing
  };

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div className="dark:bg-gray-900 flex flex-col items-center min-h-screen h-full min-w-screen">
        <div id="no-print" className="pt-10">
          <div className=" md:mx-20 lg:mx-36 ">
            <div className="flex gap-20 items-center">
              <Link to={"/dashboard/resume/" + params.resumeId + "/edit"}>
                <ArrowBigLeft
                  size={44}
                  className="text-violet-600 dark:text-violet-300"
                />
              </Link>
              <h2 className="text-center text-2xl">
                Congrats! Your ultimate AI generate Resume is ready!
              </h2>
            </div>
            <p className="text-center text-gray-400 p-2">
              Now you are ready to download your resume and you can share your
              resume url with your friends and family
            </p>
            <div className="flex justify-between px-44 my-10 gap-3">
              <Button
                onClick={handleDownload}
                className="bg-violet-600 dark:text-white hover:bg-violet-700 "
              >
                Download
              </Button>
              <RWebShare
                data={{
                  text: "Hello everyone, This is my resume please open this url",
                  url:
                    "https://resumify-ai-resume-builder.netlify.app/resume/" +
                    params.resumeId,
                  title:
                    resumeInfo?.firstName +
                    " " +
                    resumeInfo?.lastName +
                    "  resume",
                }}
             
              >
                <Button className="bg-violet-600 hover:bg-violet-700 dark:text-white">
                  Share
                </Button>
              </RWebShare>
            </div>
          </div>
        </div>

        <div className="p-8 md:mx-20 lg:mx-36 w-full md:w-3xl" id="print-area">
          {loading ? (
            <div className="flex items-center justify-center w-full ">
              <Loader2 className="animate-spin text-center dark:text-white text-purple-700" size={35} ></Loader2>{" "}
            </div>
          ) : (
            <ResumePreview />
          )}
        </div>
      </div>
    </ResumeInfoContext.Provider>
  );
};

export default ViewResume;
