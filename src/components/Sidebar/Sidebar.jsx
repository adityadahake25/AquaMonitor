import {
  LayoutDashboard,
  BarChart2,
  Bell,
  Settings,
  BookOpen,
  Brain,
} from "lucide-react";
import "./Sidebar.css";
import logo from "../../assets/aquamonitor_logo.png";

export default function Sidebar({ setPage, activePage }) {
  return (
    <div className="sidebar">
      <div>
        {/* LOGO */}
        <div className="logo">
          <img src={logo} alt="AquaMonitor Logo" className="logo-img" />

          <h2 className="logo-text">
            <span className="aqua">Aqua</span>
            <span className="monitor">Monitor</span>
          </h2>
        </div>

        {/* MENU */}
        <div className="menu">
          <div
            className={`menu-item ${
              activePage === "dashboard" ? "active" : ""
            }`}
            onClick={() => setPage("dashboard")}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </div>

          <div
            className={`menu-item ${
              activePage === "analytics" ? "active" : ""
            }`}
            onClick={() => setPage("analytics")}
          >
            <BarChart2 size={18} />
            Analytics
          </div>

          <div
            className={`menu-item ${activePage === "ai" ? "active" : ""}`}
            onClick={() => setPage("ai")}
          >
            <Brain size={18} />
            AI Insights
          </div>

          <div
            className={`menu-item ${activePage === "support" ? "active" : ""}`}
            onClick={() => setPage("support")}
          >
            <BookOpen size={18} />
            Farmer Support
          </div>

          <div className="menu-item">
            <Bell size={18} />
            Alerts
          </div>

          <div className="menu-item">
            <Settings size={18} />
            Settings
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="sidebar-footer">AquaMonitor v1.0</div>
    </div>
  );
}
