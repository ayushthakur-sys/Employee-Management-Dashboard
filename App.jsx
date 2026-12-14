import React from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import { Activity, UsersRound } from "lucide-react";
import EmployeeList from "./src/pages/EmployeeList";
import AddEmployee from "./src/pages/AddEmployee";

function Shell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/employees">
          <span className="brand-mark">
            <UsersRound size={20} />
          </span>
          <span>
            people<span className="brand-accent">OS</span>
          </span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          <NavLink
            to="/employees"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <UsersRound size={18} />
            <span>Employees</span>
            <span className="nav-dot" />
          </NavLink>
          <NavLink
            to="/employees/add"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-plus">＋</span>
            <span>Add employee</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <Activity size={18} />
            </div>
            <strong>People, in sync.</strong>
            <p>Your team directory, always up to date.</p>
          </div>
          <div className="user-profile">
            <div className="user-avatar">AT</div>
            <div>
              <strong>Alex Taylor</strong>
              <span>Workspace admin</span>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>People</strong>
          </div>
          <div className="topbar-right">
            <span className="live-indicator">
              <i /> All systems operational
            </span>
            <div className="topbar-avatar">AT</div>
          </div>
        </header>
        <div className="page-content">
          <Routes>
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/employees/add" element={<AddEmployee />} />
            <Route path="*" element={<Navigate to="/employees" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
export default function App() {
  return <Shell />;
}
