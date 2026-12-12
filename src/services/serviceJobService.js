import api from "../api/api";

export const getAllServiceJobs = () => api.get("/service-jobs/all");
export const getServiceJobsByStatus = (status) => api.get("/service-jobs/by-status", { params: { status } });
export const getServiceJobById = (id) => api.get(`/service-jobs/${id}`);
export const createServiceJob = (data) => api.post("/service-jobs/save", data);
export const updateServiceJobStatus = (id, status) => api.patch(`/service-jobs/${id}/status`, null, { params: { status } });
export const deleteServiceJob = (id) => api.delete(`/service-jobs/delete/${id}`);