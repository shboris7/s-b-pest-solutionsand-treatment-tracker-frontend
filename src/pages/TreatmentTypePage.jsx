import { useState, useEffect } from "react";
import {
  getAllTreatmentTypes,
  createTreatmentType,
  updateTreatmentType,
  deleteTreatmentType,
} from "../services/treatmentTypeService";
import { readError } from "../api/api";

export default function TreatmentTypePage() {
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({ id: null, name: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const loadTypes = async () => {
    try {
      setLoading(true);
      const response = await getAllTreatmentTypes();
      setTypes(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTypes();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, name: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      let response;
      if (form.id) {
        response = await updateTreatmentType(form.id, { name: form.name });
      } else {
        response = await createTreatmentType({ name: form.name });
      }
      setMessage({ text: response.data, type: "success" });
      setForm({ id: null, name: "" });
      loadTypes();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleEdit = (type) => {
    setForm({ id: type.id, name: type.name });
    setMessage({ text: "", type: "" });
  };

  const handleCancel = () => {
    setForm({ id: null, name: "" });
    setMessage({ text: "", type: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this treatment type?")) return;
    setMessage({ text: "", type: "" });

    try {
      const response = await deleteTreatmentType(id);
      setMessage({ text: response.data, type: "success" });
      loadTypes();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  return (
    <div>
      <h1>Treatment Types</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <h3>{form.id ? "Edit Treatment Type" : "Add New Treatment Type"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Treatment Type Name"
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

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {types.map((type) => (
              <tr key={type.id}>
                <td>{type.name}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(type)}>Edit</button>
                  <button onClick={() => handleDelete(type.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}