import JobCard from "./JobCard";

export default function JobList({ jobs, deleteJob }) {
  if (!jobs.length) return <p className="text-gray-500">No job applications found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} deleteJob={deleteJob} />
      ))}
    </div>
  );
}