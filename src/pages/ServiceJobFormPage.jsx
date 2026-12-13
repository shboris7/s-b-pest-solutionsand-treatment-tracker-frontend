import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllClients } from "../services/clientService";
import { getAllTechnicians } from "../services/technicianService";
import { createServiceJob } from "../services/serviceJobService";
import { readError } from "../api/api";

export default function ServiceJobFormPage() {
  const navigate = useNavigate();
  
  const [clients, setClients] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [form, setForm] = useState({
    clientId: "",
    technicianId: "",
    jobDate: "",
    pestType: "",
    siteAddress: "",
  });
  
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const clientRes = await getAllClients();
        const techRes = await getAllTechnicians();
        setClients(clientRes.data);
        setTechnicians(techRes.data);
      } catch (error) {
        setMessage({ text: readError(error), type: "error" });
      } finally {
        setLoading(false);
      }
    };
    loadDropdowns();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      const payload = {
        jobDate: form.jobDate,
        pestType: form.pestType,
        siteAddress: form.siteAddress,
        client: { id: form.clientId },
        technician: { id: form.technicianId },
      };
      
      await createServiceJob(payload);
      navigate("/service-jobs");
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  return (
    <div>
      <h1>Create New Service Job</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: "red" }}>
          {message.text}
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", maxWidth: "400px", backgroundColor: "white", padding: "20px", border: "1px solid #ccc" }}>
          
          <div>
            <label><strong>Client: </strong></label>
            <select name="clientId" value={form.clientId} onChange={handleChange} required style={{ width: "100%", padding: "5px" }}>
              <option value="">Select a client...</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>
              ))}
            </select>
          </div>

          <div>
            <label><strong>Technician: </strong></label>
            <select name="technicianId" value={form.technicianId} onChange={handleChange} required style={{ width: "100%", padding: "5px" }}>
              <option value="">Select a technician...</option>
              {technicians.map(t => (
                <option key={t.id} value={t.id}>{t.firstName} {t.lastName}</option>
              ))}
            </select>
          </div>

          <div>
            <label><strong>Job Date: </strong></label>
            <input type="date" name="jobDate" value={form.jobDate} onChange={handleChange} required style={{ width: "100%", padding: "5px" }} />
          </div>

          <div>
            <label><strong>Pest Type: </strong></label>
            <input type="text" name="pestType" value={form.pestType} onChange={handleChange} placeholder="e.g. Rats, Termites" required style={{ width: "100%", padding: "5px" }} />
          </div>

          <div>
            <label><strong>Site Address: </strong></label>
            <input type="text" name="siteAddress" value={form.siteAddress} onChange={handleChange} placeholder="e.g. Kigali, Kimironko" required style={{ width: "100%", padding: "5px" }} />
          </div>

          <button type="submit" style={{ padding: "10px", backgroundColor: "#0284c7", color: "white", border: "none", cursor: "pointer" }}>
            Save Service Job
          </button>
        </form>
      )}
    </div>
  );
}