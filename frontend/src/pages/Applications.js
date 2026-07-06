import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Applications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/jobs/applications')
      .then(res => setApps(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Admin Applications Dashboard</h1>
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Candidate Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Job Applied</th>
            <th className="p-4 text-left">Resume Link</th>
          </tr>
        </thead>
        <tbody>
          {apps.map(app => (
            <tr key={app._id} className="border-t">
              <td className="p-4">{app.name}</td>
              <td className="p-4">{app.email}</td>
              <td className="p-4">{app.jobId?.title}</td>
              <td className="p-4 text-blue-600 underline"><a href={app.resumeLink} target="_blank">View Resume</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;