import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaFolderOpen,
  FaBookmark,
  FaUsers,
  FaTools,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";
import "../styles/sidebar.css";

const Sidebar = ({ role, onLogout }) => {
  return (
    <aside className="sidebar">
      <h2>Biblioteca Virtual</h2>
      <nav>
        <p className="section">PERSONAL</p>
        <ul>
          <li>
            <Link to="/home" className="sidebar-link">
              <FaHome className="icon" />
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/explorar" className="sidebar-link">
              <FaFolderOpen className="icon" />
              Explorar
            </Link>
          </li>
          <li>
            <Link to="/guardado" className="sidebar-link">
              <FaBookmark className="icon" />
              Guardado
            </Link>
          </li>
        </ul>

        {role === "ADMIN" && (
          <>
            <p className="section">ADMINISTRACIÓN</p>
            <ul>
              <li>
                <Link to="/admin/usuarios" className="sidebar-link">
                  <FaUsers className="icon" />
                  Usuarios
                </Link>
              </li>
              <li>
                <Link to="/admin/gestion" className="sidebar-link">
                  <FaTools className="icon" />
                  Gestión
                </Link>
              </li>
              <li>
                <Link to="/admin/stats" className="sidebar-link">
                  <FaChartBar className="icon" />
                  Estadística
                </Link>
              </li>
            </ul>
          </>
        )}
      </nav>

      <button onClick={onLogout} className="logout-btn">
        <FaSignOutAlt className="icon" /> Cerrar sesión
      </button>
    </aside>
  );
};

export default Sidebar;
