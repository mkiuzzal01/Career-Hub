import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getJobApplication } from "../../Utility/LocalStorage";
import Applied_job_cart from "../Applied_job_cart/Applied_job_cart";

const Applied_jobs = () => {
  const jobs = useLoaderData();
  const [AppliedJob, setAppliedJob] = useState([]);
  const [displayJobs,setDisplayJobs] = useState([]);

  useEffect(() => {
    const jobApplied = getJobApplication();
    if (jobApplied.length > 0) {
      const Applied = jobs.filter(job => jobApplied.includes(job.id));
      setAppliedJob(Applied);
      setDisplayJobs(Applied);
    }
  }, [jobs]);

  
  const handleJobs = short =>{
    if(short === 'All'){
        setDisplayJobs(AppliedJob);
    }else if(short ==='remote'){
        const remoteJobs = AppliedJob.filter(job=> job.remote_or_onsite === 'Remote');
        setDisplayJobs(remoteJobs);
    }else if (short === 'onsite'){
        const onsite = AppliedJob.filter(job=> job.remote_or_onsite ==='Onsite');
        setDisplayJobs(onsite);
    }

  return null;
};

export default Applied_jobs;
