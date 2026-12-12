import api from "../api/api";

export const getAllVans = () => api.get("/vans/all");
export const getFreeVans = () => api.get("/vans/free");
export const createVan = (data) => api.post("/vans/save", data);
export const updateVan = (id, data) => api.put(`/vans/update/${id}`, data);
export const deleteVan = (id) => api.delete(`/vans/delete/${id}`);