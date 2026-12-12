import api from "../api/api";

export const getAllClients = () => api.get("/clients/all");
export const getClientByLastName = (lastName) => api.get("/clients/by-last-name", { params: { lastName } });
export const createClient = (data) => api.post("/clients/save", data);
export const updateClient = (id, data) => api.put(`/clients/update/${id}`, data);
export const deleteClient = (id) => api.delete(`/clients/delete/${id}`);