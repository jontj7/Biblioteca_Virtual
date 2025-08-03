// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/login/Login'
import Register from './pages/login/Register'
import Home from './pages/home/Home'
import GestionHome from './pages/administracion/gestion/GestionHome'

function App() {
  const token = localStorage.getItem('token')

  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={!token ? <Login /> : <Navigate to="/home" />} />
        <Route path="/register" element={!token ? <Register /> : <Navigate to="/home" />} />

        {/* Rutas privadas */}
        <Route path="/home" element={token ? <Home /> : <Navigate to="/login" />} />
        <Route path="/admin/gestion" element={token ? <GestionHome /> : <Navigate to="/login" />} />

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to={token ? "/home" : "/login"} />} />
      </Routes>
    </Router>
  )
}

export default App
