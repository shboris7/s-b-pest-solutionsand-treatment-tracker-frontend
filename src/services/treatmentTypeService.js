import api from "../api/api";

export const getAllTreatmentTypes = () => api.get("/treatment-types/all");
export const createTreatmentType = (data) => api.post("/treatment-types/save", data);
export const updateTreatmentType = (id, data) => api.put(`/treatment-types/update/${id}`, data);
export const deleteTreatmentType = (id) => api.delete(`/treatment-types/delete/${id}`);