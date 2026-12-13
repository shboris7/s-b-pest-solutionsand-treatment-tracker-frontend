import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getTreatmentLogsByClientPhone } from "../services/treatmentLogService";
import { readError } from "../api/api";

export default function ClientTreatmentLogPage() {
  const { phone } = useParams();
  
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        setLoading(true);
        const response = await getTreatmentLogsByClientPhone(phone);
        setLogs(response.data);
      } catch (error) {
        setMessage({ text: readError(error), type: "error" });
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, [phone]);

  return (
    <div>
      <Link to="/clients">← Back to clients</Link>
      <h1>Treatment History for Phone: {phone}</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: "red" }}>
          {message.text}
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : logs.length === 0 ? (
        <p>No treatment logs found for this client.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>Date Applied</th>
              <th>Product Name</th>
              <th>Quantity Used</th>
              <th>Notes</th>
              <th>Service Job Date</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{log.appliedDate}</td>
                <td>{log.productName}</td>
                <td>{log.quantityUsed}</td>
                <td>{log.notes}</td>
                <td>{log.serviceJob ? log.serviceJob.jobDate : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}