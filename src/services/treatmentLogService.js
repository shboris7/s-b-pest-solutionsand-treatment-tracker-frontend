import api from "../api/api";

export const getTreatmentLogsByClientPhone = (phone) => api.get(`/treatment-logs/client/${phone}`);
export const createTreatmentLog = (serviceJobId, data) => api.post("/treatment-logs/save", data, { params: { serviceJobId } });