import { useState, useEffect } from "react";
import {
  getAllClients,
  getClientByLastName,
  createClient,
  updateClient,
  deleteClient,
} from "../services/clientService";
import { readError } from "../api/api";

export default function ClientPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ id: null, firstName: "", lastName: "", phone: "", address: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const loadClients = async () => {
    try {
      setLoading(true);
      setIsSearching(false);
      const response = await getAllClients();
      setClients(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });
    try {
      setLoading(true);
      setIsSearching(true);
      const response = await getClientByLastName(searchTerm);
      setClients(response.data);
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleShowAll = () => {
    setSearchTerm("");
    loadClients();
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    try {
      let response;
      if (form.id) {
        response = await updateClient(form.id, form);
      } else {
        response = await createClient(form);
      }
      setMessage({ text: response.data, type: "success" });
      setForm({ id: null, firstName: "", lastName: "", phone: "", address: "" });
      loadClients();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  const handleEdit = (client) => {
    setForm({ id: client.id, firstName: client.firstName, lastName: client.lastName, phone: client.phone, address: client.address });
    setMessage({ text: "", type: "" });
  };

  const handleCancel = () => {
    setForm({ id: null, firstName: "", lastName: "", phone: "", address: "" });
    setMessage({ text: "", type: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    setMessage({ text: "", type: "" });

    try {
      const response = await deleteClient(id);
      setMessage({ text: response.data, type: "success" });
      loadClients();
    } catch (error) {
      setMessage({ text: readError(error), type: "error" });
    }
  };

  return (
    <div>
      <h1>Clients</h1>

      {message.text && (
        <div style={{ padding: "10px", marginBottom: "15px", color: "white", backgroundColor: message.type === "success" ? "green" : "red" }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <h3>{form.id ? "Edit Client" : "Add New Client"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" required />
          <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" required />
          <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
          <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Address" required />
          <button type="submit">{form.id ? "Update" : "Save"}</button>
          {form.id && <button type="button" onClick={handleCancel}>Cancel</button>}
        </form>
      </div>

      <div style={{ marginBottom: "15px", display: "flex", gap: "10px", alignItems: "center" }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Search by Last Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <button onClick={handleShowAll}>Show all</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : clients.length === 0 && isSearching ? (
        <p><strong>No client found</strong></p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%", backgroundColor: "white" }}>
          <thead>
            <tr style={{ backgroundColor: "#e2e8f0" }}>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>{client.firstName}</td>
                <td>{client.lastName}</td>
                <td>{client.phone}</td>
                <td>{client.address}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(client)}>Edit</button>
                  <button onClick={() => handleDelete(client.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}