import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getAllServiceJobs,
  getServiceJobsByStatus,
  updateServiceJobStatus,
  deleteServiceJob,
} from "../services/serviceJobService";
import { readError } from "../api/api";

export default function ServiceJobPage() {
  const [jobs, setJobs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    try {
      setLoading(true);
      let response;
      if (statusFilter === "All") {
        response = await getAllServiceJobs();
      } else {
        response = await getServiceJobsByStatus(statusFilter);
      }
      setJobs(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    setMessage({ text: "", type: "" });
    try {
      const response = await updateServiceJobStatus(id, newStatus);
      setMessage({ text: response.data, type: "success" });
      loadJobs();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service job?")) return;
    setMessage({ text: "", type: "" });

    try {
      const response = await deleteServiceJob(id);
      setMessage({ text: response.data, type: "success" });
      loadJobs();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "REQUESTED": return "orange";
      case "DISPATCHED": return "blue";
      case "TREATED": return "green";
      case "CALLED_OFF": return "red";
      default: return "black";
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Service Jobs</h1>
        <Link to="/service-jobs/new">
          <button style={{ padding: "10px", backgroundColor: "#0284c7", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
            + New Service Job
          </button>
        </Link>
      </div>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label><strong>Filter by Status: </strong></label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="REQUESTED">REQUESTED</option>
          <option value="DISPATCHED">DISPATCHED</option>
          <option value="TREATED">TREATED</option>
          <option value="CALLED_OFF">CALLED_OFF</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>Date</th>
              <th>Client</th>
              <th>Technician</th>
              <th>Pest Type</th>
              <th>Site Address</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link to={`/service-jobs/${job.id}`}>{job.jobDate}</Link>
                </td>
                <td>{job.client ? job.client.firstName : "-"}</td>
                <td>{job.technician ? job.technician.firstName : "-"}</td>
                <td>{job.pestType}</td>
                <td>{job.siteAddress}</td>
                <td style={{ color: getStatusColor(job.status), fontWeight: "bold" }}>
                  {job.status}
                </td>
                <td>
                  <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                    {job.status === "REQUESTED" && (
                      <>
                        <button onClick={() => handleStatusChange(job.id, "DISPATCHED")}>DISPATCHED</button>
                        <button onClick={() => handleStatusChange(job.id, "CALLED_OFF")}>CALLED_OFF</button>
                      </>
                    )}
                    {job.status === "DISPATCHED" && (
                      <>
                        <button onClick={() => handleStatusChange(job.id, "TREATED")}>TREATED</button>
                        <button onClick={() => handleStatusChange(job.id, "CALLED_OFF")}>CALLED_OFF</button>
                      </>
                    )}
                    <button onClick={() => handleDelete(job.id)} style={{ color: "red" }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}