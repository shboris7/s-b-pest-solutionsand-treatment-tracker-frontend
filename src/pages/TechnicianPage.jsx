import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getAllTechnicians,
  createTechnician,
  updateTechnician,
  deleteTechnician,
} from "../services/technicianService";
import { readError } from "../api/api";

export default function TechnicianPage() {
  const [technicians, setTechnicians] = useState([]);
  const [form, setForm] = useState({ id: null, firstName: "", lastName: "", certificationLevel: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const loadTechnicians = async () => {
    try {
      setLoading(true);
      const response = await getAllTechnicians();
      setTechnicians(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTechnicians();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      let response;
      if (form.id) {
        response = await updateTechnician(form.id, form);
      } else {
        response = await createTechnician(form);
      }
      setMessage({ text: response.data, type: "success" });
      setForm({ id: null, firstName: "", lastName: "", certificationLevel: "" });
      loadTechnicians();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleEdit = (tech) => {
    setForm({ id: tech.id, firstName: tech.firstName, lastName: tech.lastName, certificationLevel: tech.certificationLevel });
    setMessage({ text: "", type: "" });
  };

  const handleCancel = () => {
    setForm({ id: null, firstName: "", lastName: "", certificationLevel: "" });
    setMessage({ text: "", type: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this technician?")) return;
    setMessage({ text: "", type: "" });

    try {
      const response = await deleteTechnician(id);
      setMessage({ text: response.data, type: "success" });
      loadTechnicians();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  return (
    <div>
      <h1>Technicians</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <h3>{form.id ? "Edit Technician" : "Add New Technician"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" required />
          <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" required />
          <input type="text" name="certificationLevel" value={form.certificationLevel} onChange={handleChange} placeholder="Certification Level" required />
          <button type="submit">{form.id ? "Update" : "Save"}</button>
          {form.id && <button type="button" onClick={handleCancel}>Cancel</button>}
        </form>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Certification</th>
              <th>Van</th>
              <th>Treatment Types</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {technicians.map((tech) => (
              <tr key={tech.id}>
                <td>
                  <Link to={`/technicians/${tech.id}`}>{tech.firstName}</Link>
                </td>
                <td>{tech.lastName}</td>
                <td>{tech.certificationLevel}</td>
                <td>{tech.van ? tech.van.vanNumber : "-"}</td>
                <td>{tech.treatmentTypes && tech.treatmentTypes.length > 0 ? tech.treatmentTypes.map(t => t.name).join(", ") : "-"}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(tech)}>Edit</button>
                  <button onClick={() => handleDelete(tech.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}