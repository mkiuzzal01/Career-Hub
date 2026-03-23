import { useLoaderData, useParams } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { SaveJobApplication, getJobApplication } from "../../Utility/LocalStorage";

const Job_Details = () => {
  const jobs = useLoaderData();
  const { Job_ID } = useParams();
  const ID = parseInt(Job_ID);
  const info = jobs.find((job) => job.id === ID);
  const {
    job_description,
    job_responsibility,
    educational_requirements,
    experiences,
    contact_information,
    salary,
    job_title,
  } = info;
  const handleAppliedJob =(match_id)=>{
    const AppliedJob = getJobApplication();
    if (!AppliedJob.includes(match_id)){
      SaveJobApplication(ID);
      toast.success("Application Submitted Successfully!", {
        position: "top-left"
      });
    }else{
      toast.warn("Application Submitted Successfully!", {
        position: "top-right"
      });
    }      
  }
  return (
    <div className="p-8">
      <h1 className="text-4xl text-center my-4">Job Details</h1>
      <div className="grid grid-cols-3">
        <div className="space-y-4 col-span-2">
          <p>
            <span className="font-extrabold">Job Description: </span>
            <span>{job_description}</span>

  return null;
};

export default Job_Details;
