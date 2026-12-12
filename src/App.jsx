import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import TreatmentTypePage from "./pages/TreatmentTypePage";
import VanPage from "./pages/VanPage";
import ClientPage from "./pages/ClientPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="treatment-types" element={<TreatmentTypePage />} />
        <Route path="vans" element={<VanPage />} />
        <Route path="clients" element={<ClientPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;