import React from 'react';
import { Link } from 'react-router-dom';

function JobCard({ job }) {
  return (
    <div className="border p-4 rounded shadow-md m-2">
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-sm text-gray-500 mb-4">{job.location}</p>
      
      {/* View Details Button with Router Link */}
      <Link 
        to={`/job/${job._id}`} 
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}

export default JobCard;