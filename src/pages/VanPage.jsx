import { useState, useEffect } from "react";
import {
  getAllVans,
  getFreeVans,
  createVan,
  updateVan,
  deleteVan,
} from "../services/vanService";
import { readError } from "../api/api";

export default function VanPage() {
  const [vans, setVans] = useState([]);
  const [form, setForm] = useState({ id: null, vanNumber: "", name: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const loadVans = async () => {
    try {
      setLoading(true);
      let response;
      if (showFreeOnly) {
        response = await getFreeVans();
      } else {
        response = await getAllVans();
      }
      setVans(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVans();
  }, [showFreeOnly]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      const payload = {
        vanNumber: Number(form.vanNumber),
        name: form.name,
      };

      let response;
      if (form.id) {
        response = await updateVan(form.id, payload);
      } else {
        response = await createVan(payload);
      }
      setMessage({ text: response.data, type: "success" });
      setForm({ id: null, vanNumber: "", name: "" });
      loadVans();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleEdit = (van) => {
    setForm({ id: van.id, vanNumber: van.vanNumber, name: van.name });
    setMessage({ text: "", type: "" });
  };

  const handleCancel = () => {
    setForm({ id: null, vanNumber: "", name: "" });
    setMessage({ text: "", type: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this van?")) return;
    setMessage({ text: "", type: "" });

    try {
      const response = await deleteVan(id);
      setMessage({ text: response.data, type: "success" });
      loadVans();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  return (
    <div>
      <h1>Vans</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <h3>{form.id ? "Edit Van" : "Add New Van"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
          <input
            type="number"
            name="vanNumber"
            value={form.vanNumber}
            onChange={handleChange}
            placeholder="Van Number"
            required
          />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Van Name"
            required
          />
          <button type="submit">{form.id ? "Update" : "Save"}</button>
          {form.id && (
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <button onClick={() => setShowFreeOnly(false)} disabled={!showFreeOnly}>
          All vans
        </button>
        <button onClick={() => setShowFreeOnly(true)} disabled={showFreeOnly}>
          Free vans
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>Van Number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vans.map((van) => (
              <tr key={van.id}>
                <td>{van.vanNumber}</td>
                <td>{van.name}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(van)}>Edit</button>
                  <button onClick={() => handleDelete(van.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}