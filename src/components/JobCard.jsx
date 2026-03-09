export default function JobCard({ job, deleteJob }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold text-lg">{job.position}</h2>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-gray-500 text-sm">Applied: {job.dateApplied}</p>
      <p
        className={`inline-block px-2 py-1 mt-2 rounded text-sm font-semibold ${
          job.status === "Applied"
            ? "bg-blue-100 text-blue-800"
            : job.status === "Interview"
            ? "bg-yellow-100 text-yellow-800"
            : job.status === "Offer"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }`}
      >
        {job.status}
      </p>
      {job.notes && <p className="mt-2 text-gray-700">{job.notes}</p>}
      <button
        onClick={() => deleteJob(job.id)}
        className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
}