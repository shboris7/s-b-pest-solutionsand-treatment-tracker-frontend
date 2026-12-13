import { useState, useEffect } from "react";
import { getDashboardSummary } from "../services/dashboardService";
import { readError } from "../api/api";

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const response = await getDashboardSummary();
        setSummary(response.data);
      } catch (error) {
        setMessage({ text: readError(error), type: "error" });
      } finally {
        setLoading(false);
      }
    };
    loadSummary();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (message.text) return <p style={{ color: "red" }}>{message.text}</p>;

  return (
    <div>
      <h1>Dashboard Summary</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginTop: "20px" }}>
        
        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Clients</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{summary.clients}</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Technicians</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{summary.technicians}</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Free Vans</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{summary.freeVans}</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Jobs Today</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{summary.jobsToday}</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Requested Jobs</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold", color: "orange" }}>{summary.requested}</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", textAlign: "center" }}>
          <h3>Treatment Logs</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{summary.treatmentLogs}</p>
        </div>

      </div>
    </div>
  );
}