import { Loader2, PlusSquare } from "lucide-react";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "../components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { createNewResume } from "../service/resumeService";

const AddResume = ({ user_Id }) => {

  const [openDialogue, setOpenDialogue] = useState(false);
  const [resumeTitle, setResumeTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onCreate = async () => {
    try {
      setLoading(true);
  
      const body = {
        user_Id: user_Id,
        resume_name: resumeTitle,
      };
      const response = await createNewResume(body);
      setLoading(false);

      navigate("/dashboard/resume/" + response?.data?._id + "/edit");

    } catch (error) {
      toast.error("Error to create new resume", {
        style: {
          backgroundColor: "white",
          color: "red",
          border: "1px solid red",
        },
      });
      setLoading(false);
      
    }
  };

  return (
    <div className="mt-5 ">
      <div
        onClick={() => setOpenDialogue(true)}
        className="p-14 py-24 border-1 border-dashed border-violet-500 items-center flex justify-center rounded-lg bg-indigo-50 h-[280px] hover:scale-105 transition-all hover:shadow-md cursor-pointer "
      >
        <PlusSquare className="text-violet-600" />
      </div>

      <Dialog open={openDialogue} onOpenChange={setOpenDialogue}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Resume</DialogTitle>
            <DialogDescription>
              <label>Add a title for your new resume</label>
              <Input
                className="my-2 dark:text-white text-violet-600 border-1 border-gray-200 outline-none focus:ring-0 shadow-none"
                placeholder="Ex.Full Stack resume"
                onChange={(e) => setResumeTitle(e.target.value)}
              />
            </DialogDescription>
            {/* DialogClose component to close the dialog on "X" click */}

            <div className="flex justify-end gap-5">
              <Button onClick={() => setOpenDialogue(false)} variant="ghost">
                Cancel
              </Button>
              <Button
                disabled={!resumeTitle || loading}
                onClick={onCreate}
                className="bg-violet-500 hover:bg-violet-600 text-white outline-0"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Create"}
              </Button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddResume;
