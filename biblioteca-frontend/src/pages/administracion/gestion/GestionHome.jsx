// src/pages/administracion/gestion/GestionHome.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GestionHome = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');

    axios.get('http://localhost:8080/api/usuarios', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setUsuarios(res.data);
      setCargando(false);
    })
    .catch((err) => {
      console.error('Error al obtener usuarios:', err);
      setCargando(false);
    });
  }, []);

  if (cargando) return <div className="text-white p-6">Cargando usuarios...</div>;

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Gestión de Usuarios</h1>

      <table className="w-full text-left bg-gray-800 rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-700">
            <th className="py-2 px-4">ID</th>
            <th className="py-2 px-4">Nombre</th>
            <th className="py-2 px-4">Correo</th>
            <th className="py-2 px-4">Rol</th>
            <th className="py-2 px-4">Estado</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id} className="border-t border-gray-600">
              <td className="py-2 px-4">{u.id}</td>
              <td className="py-2 px-4">{u.nombre}</td>
              <td className="py-2 px-4">{u.correo}</td>
              <td className="py-2 px-4">
                {Array.isArray(u.roles) && u.roles.length > 0
                  ? u.roles.join(', ')
                  : 'Sin rol'}
              </td>
              <td className="py-2 px-4">{u.isActive ? 'Activo' : 'Inactivo'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionHome;
