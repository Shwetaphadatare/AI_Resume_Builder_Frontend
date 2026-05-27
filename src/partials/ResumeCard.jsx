import { EllipsisVertical } from "lucide-react";
import React from "react";
import {  useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Swal from "sweetalert2";
import { Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,

} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteResumeByID, renameResumeDetail } from "../service/resumeService";

const ResumeCard = ({ resume, index, getAllResume }) => {
  const navigate = useNavigate();
  const [openDialogue, setOpenDialogue] = useState(false);
  const [resumeTitle, setResumeTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const confirmDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#4B0082",
      cancelButtonColor: "#DC143C",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteResume();
        Swal.fire({
          title: "Deleted!",
          text: "Your resume has been deleted.",
          icon: "success",
        });
      }
    });
  };

  const downloadResume = async () => {
    navigate("/my-resume/" + resume._id + "/view");
  };

  const deleteResume = async () => {
    try {
    
      await deleteResumeByID(resume._id);
      toast.success("Deleted succesfully", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
      getAllResume();
    } catch (error) {
      toast.error("error to delete resume!", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
     
    }
  };
  const editResume = () => {
    navigate("/dashboard/resume/" + resume._id + "/edit");
  };
  const renameResume = async () => {
    setLoading(true);
    try {
    
      await renameResumeDetail(resume._id, resumeTitle);

      toast.success("Rename succesfully", {
        style: {
          backgroundColor: "white",
          color: "#7f22fe",
          border: "1px solid #7f22fe",
        },
      });
      getAllResume();
      setLoading(false);
      setOpenDialogue(false);
    } catch (error) {

      setLoading(false);
     
      toast.error("Please try again!", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
      setOpenDialogue(false);
    }
  };
  return (
    <>
      <div className="mt-5">
        <div
          style={{
            border: 0,
            background: "linear-gradient(to bottom,#E6E6FA,#DDA0DD)",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
          className="px-2 py-2 flex flex-col items-start justify-center h-[280px] border-b-4 border-t-4  border-indigo-600
 rounded-lg
        hover:scale-105 transition-all hover:shadow-md shadow-secondary mx-3"
        >
          <div className="h-full  w-full flex flex-col justify-between">
            <div className="py-5 w-full flex flex-col items-center">
              <img
                src="/resumeDash.png"
                width={80}
                height={80}
                className="rounded-full"
              ></img>
              <h2 className="text-center my-1 capitalize text-violet-600 dark:text-violet-800 font-bold">
                {resume.resume_name}
              </h2>
            </div>

            {/* <Notebook  /> */}
            <div className=" w-full text-end">
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <EllipsisVertical className="dark:text-violet-700 text-violet-800" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={editResume}>Edit</DropdownMenuItem>
                  <DropdownMenuItem onClick={confirmDelete}>
                    Delete
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={downloadResume}>
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setOpenDialogue(true)}>
                    {" "}
                    Rename
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Dialog open={openDialogue} onOpenChange={setOpenDialogue}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Rename resume</DialogTitle>
                    <DialogDescription>
                      <label>Add a new title for your resume</label>
                      <Input
                        className="my-2 dark:text-white text-violet-600 border-1 border-gray-200 outline-none focus:ring-0 shadow-none"
                        placeholder="Ex.Full Stack resume"
                        onChange={(e) => setResumeTitle(e.target.value)}
                      />
                    </DialogDescription>
                    {/* DialogClose component to close the dialog on "X" click */}

                    <div className="flex justify-end gap-5">
                      <Button
                        onClick={() => setOpenDialogue(false)}
                        variant="ghost"
                      >
                        Cancel
                      </Button>
                      <Button
                        disabled={!resumeTitle || loading}
                        onClick={renameResume}
                        className="bg-violet-500 hover:bg-violet-600 text-white outline-0"
                      >
                        {loading ? (
                          <Loader2 className="animate-spin" />
                        ) : (
                          "Rename"
                        )}
                      </Button>
                    </div>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResumeCard;
