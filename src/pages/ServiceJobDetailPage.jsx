import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getServiceJobById } from "../services/serviceJobService";
import { createTreatmentLog } from "../services/treatmentLogService";
import { readError } from "../api/api";

export default function ServiceJobDetailPage() {
  const { id } = useParams();
  
  const [job, setJob] = useState(null);
  const [logForm, setLogForm] = useState({ productName: "", notes: "", quantityUsed: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const loadJob = async () => {
    try {
      setLoading(true);
      const response = await getServiceJobById(id);
      setJob(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
  }, [id]);

  const handleChange = (e) => {
    setLogForm({ ...logForm, [e.target.name]: e.target.value });
  };

  const handleSubmitLog = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      const payload = {
        productName: logForm.productName,
        notes: logForm.notes,
        quantityUsed: Number(logForm.quantityUsed),
      };
      
      const response = await createTreatmentLog(id, payload);
      setMessage({ text: response.data, type: "success" });
      setLogForm({ productName: "", notes: "", quantityUsed: "" });
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  if (loading && !job) return <p>Loading...</p>;
  if (!job) return <p style={{ color: "red" }}>{message.text}</p>;

  return (
    <div>
      <Link to="/service-jobs">← Back to service jobs</Link>
      <h1>Service Job Details</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ backgroundColor: "white", padding: "15px", border: "1px solid #ccc", marginBottom: "20px" }}>
        <p><strong>Date:</strong> {job.jobDate}</p>
        <p><strong>Client:</strong> {job.client ? `${job.client.firstName} ${job.client.lastName}` : "-"}</p>
        <p><strong>Technician:</strong> {job.technician ? `${job.technician.firstName} ${job.technician.lastName}` : "-"}</p>
        <p><strong>Status:</strong> {job.status}</p>
        <p><strong>Pest Type:</strong> {job.pestType}</p>
        <p><strong>Site Address:</strong> {job.siteAddress}</p>
        {job.client && (
          <Link to={`/clients/${job.client.phone}/treatment-logs`}>
            See all the treatment logs of this client
          </Link>
        )}
      </div>

      {job.status === "TREATED" ? (
        <div style={{ backgroundColor: "white", padding: "15px", border: "1px solid #ccc" }}>
          <h3>Add a Treatment Log</h3>
          <form onSubmit={handleSubmitLog} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
            <input type="text" name="productName" value={logForm.productName} onChange={handleChange} placeholder="Product Name (e.g. Termidor SC)" required />
            <input type="text" name="notes" value={logForm.notes} onChange={handleChange} placeholder="Notes (e.g. Applied around foundation)" required />
            <input type="number" name="quantityUsed" value={logForm.quantityUsed} onChange={handleChange} placeholder="Quantity Used" required />
            <button type="submit" style={{ padding: "10px", backgroundColor: "#0284c7", color: "white", border: "none", cursor: "pointer" }}>Save Treatment Log</button>
          </form>
        </div>
      ) : (
        <p style={{ color: "red", fontWeight: "bold" }}>Treatment logs are only for TREATED service jobs</p>
      )}
    </div>
  );
}