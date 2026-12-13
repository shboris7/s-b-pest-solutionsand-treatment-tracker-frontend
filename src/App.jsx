import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import TreatmentTypePage from "./pages/TreatmentTypePage";
import VanPage from "./pages/VanPage";
import ClientPage from "./pages/ClientPage";
import TechnicianPage from "./pages/TechnicianPage";
import TechnicianDetailPage from "./pages/TechnicianDetailPage";
import ServiceJobPage from "./pages/ServiceJobPage";
import ServiceJobFormPage from "./pages/ServiceJobFormPage";
import ServiceJobDetailPage from "./pages/ServiceJobDetailPage";
import ClientTreatmentLogPage from "./pages/ClientTreatmentLogPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="treatment-types" element={<TreatmentTypePage />} />
        <Route path="vans" element={<VanPage />} />
        <Route path="clients" element={<ClientPage />} />
        <Route path="technicians" element={<TechnicianPage />} />
        <Route path="technicians/:id" element={<TechnicianDetailPage />} />
        <Route path="service-jobs" element={<ServiceJobPage />} />
        <Route path="service-jobs/new" element={<ServiceJobFormPage />} />
        <Route path="service-jobs/:id" element={<ServiceJobDetailPage />} />
        <Route path="clients/:phone/treatment-logs" element={<ClientTreatmentLogPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;