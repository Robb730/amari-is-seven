// App.jsx
import { Routes, Route } from "react-router-dom";
import GuestGatePage from "./pages/GuestGatePage";
import MissionAlertPage from "./pages/MissionAlertPage";
import BriefingPage from "./pages/BriefingPage";
import PartyPage from "./pages/PartyPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import RequireGuest from "./components/RequireGuest";
import RequireAdmin from "./components/RequireAdmin";

export default function App() {
  return (
    <Routes>
      <Route path="/gate" element={<GuestGatePage />} />

      <Route path="/" element={<RequireGuest><MissionAlertPage /></RequireGuest>} />
      <Route path="/briefing" element={<RequireGuest><BriefingPage /></RequireGuest>} />
      <Route path="/party" element={<RequireGuest><PartyPage /></RequireGuest>} />

      <Route path="/admin-login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<RequireAdmin><AdminDashboardPage /></RequireAdmin>} />
    </Routes>
  );
}