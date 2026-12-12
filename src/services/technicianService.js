import api from "../api/api";

export const getAllTechnicians = () => api.get("/technicians/all");
export const getTechnicianById = (id) => api.get(`/technicians/${id}`);
export const getClientsOfTechnician = (id) => api.get(`/clients/of-technician/${id}`);
export const createTechnician = (data) => api.post("/technicians/save", data);
export const updateTechnician = (id, data) => api.put(`/technicians/update/${id}`, data);
export const deleteTechnician = (id) => api.delete(`/technicians/delete/${id}`);
export const addTreatmentTypeToTechnician = (techId, typeId) => api.put(`/technicians/${techId}/treatment-types/${typeId}`);
export const changeTechnicianVan = (techId, vanNumber) => api.patch(`/technicians/${techId}/van`, null, { params: { vanNumber } });