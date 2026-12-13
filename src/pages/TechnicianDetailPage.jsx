import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getTechnicianById,
  getClientsOfTechnician,
  addTreatmentTypeToTechnician,
  changeTechnicianVan,
} from "../services/technicianService";
import { getAllTreatmentTypes } from "../services/treatmentTypeService";
import { getFreeVans } from "../services/vanService";
import { readError } from "../api/api";

export default function TechnicianDetailPage() {
  const { id } = useParams();
  const [tech, setTech] = useState(null);
  const [clients, setClients] = useState([]);
  const [allTypes, setAllTypes] = useState([]);
  const [freeVans, setFreeVans] = useState([]);
  
  const [selectedType, setSelectedType] = useState("");
  const [selectedVan, setSelectedVan] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      setMessage({ text: "", type: "" });
      
      const techRes = await getTechnicianById(id);
      setTech(techRes.data);
      
      const clientsRes = await getClientsOfTechnician(id);
      setClients(clientsRes.data);
      
      const typesRes = await getAllTreatmentTypes();
      setAllTypes(typesRes.data);
      
      const vansRes = await getFreeVans();
      setFreeVans(vansRes.data);
      
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleAddType = async () => {
    if (!selectedType) return;
    try {
      const response = await addTreatmentTypeToTechnician(id, selectedType);
      setMessage({ text: response.data, type: "success" });
      loadData();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleChangeVan = async () => {
    if (!selectedVan) return;
    try {
      const response = await changeTechnicianVan(id, selectedVan);
      setMessage({ text: response.data, type: "success" });
      loadData();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  if (loading && !tech) return <p>Loading...</p>;
  if (!tech) return <p style={{ color: "red" }}>{message.text}</p>;

  return (
    <div>
      <Link to="/technicians">← Back to technicians</Link>
      <h1>{tech.firstName} {tech.lastName}</h1>
      
      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px", backgroundColor: "white", padding: "15px", border: "1px solid #ccc" }}>
        <h3>Details</h3>
        <p><strong>Certification:</strong> {tech.certificationLevel}</p>
        <p><strong>Van:</strong> {tech.van ? `${tech.van.name} (Number ${tech.van.vanNumber})` : "No van assigned"}</p>
        <p><strong>Treatment Types:</strong> {tech.treatmentTypes && tech.treatmentTypes.length > 0 ? tech.treatmentTypes.map(t => t.name).join(", ") : "None"}</p>
      </div>

      <div style={{ display: "flex", gap: "20px", marginBottom: "30px", flexWrap: "wrap" }}>
        <div style={{ backgroundColor: "white", padding: "15px", border: "1px solid #ccc", flex: 1 }}>
          <h3>Add Treatment Type</h3>
          <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <option value="">Select a type...</option>
            {allTypes.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <button onClick={handleAddType} style={{ marginLeft: "10px" }}>Add</button>
        </div>

        <div style={{ backgroundColor: "white", padding: "15px", border: "1px solid #ccc", flex: 1 }}>
          <h3>Change Van</h3>
          <select value={selectedVan} onChange={(e) => setSelectedVan(e.target.value)}>
            <option value="">Select a free van...</option>
            {freeVans.map(v => (
              <option key={v.id} value={v.vanNumber}>{v.name} (Number {v.vanNumber})</option>
            ))}
          </select>
          <button onClick={handleChangeVan} style={{ marginLeft: "10px" }}>Change</button>
        </div>
      </div>

      <h3>Clients of this technician</h3>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
        <thead>
          <tr style={{ backgroundColor: "#e2e8f0" }}>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id}>
              <td>{c.firstName}</td>
              <td>{c.lastName}</td>
              <td>{c.phone}</td>
            </tr>
          ))}
          {clients.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>No clients found for this technician.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}