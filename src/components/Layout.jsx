import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header style={{ padding: "10px", backgroundColor: "#1e293b", color: "white" }}>
        <h2>SB Pest Solutions and Treatment Tracker</h2>
        <nav style={{ display: "flex", gap: "15px", marginTop: "10px", flexWrap: "wrap" }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Home</NavLink>
          <NavLink to="/dashboard" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Dashboard</NavLink>
          <NavLink to="/clients" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Clients</NavLink>
          <NavLink to="/technicians" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Technicians</NavLink>
          <NavLink to="/treatment-types" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Treatment Types</NavLink>
          <NavLink to="/vans" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Vans</NavLink>
          <NavLink to="/service-jobs" style={({ isActive }) => ({ color: isActive ? "#38bdf8" : "white", textDecoration: "none" })}>Service Jobs</NavLink>
        </nav>
      </header>
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}