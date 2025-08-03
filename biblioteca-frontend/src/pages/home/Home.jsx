import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { jwtDecode } from 'jwt-decode';

const Home = () => {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token && token.split('.').length === 3) {
      try {
        const decoded = jwtDecode(token);
        console.log('🔍 Token decodificado:', decoded); // Mostrar token completo en consola

        // Detectar rol según estructura del token
        let resolvedRole = 'USUARIO'; // por defecto
        if (Array.isArray(decoded.roles) && decoded.roles.includes('ADMIN')) {
          resolvedRole = 'ADMIN';
        } else if (typeof decoded.role === 'string' && decoded.role === 'ADMIN') {
          resolvedRole = 'ADMIN';
        }

        setRole(resolvedRole);
      } catch (error) {
        console.error('❌ Error al decodificar el token:', error.message);
        localStorage.removeItem('token');
      }
    } else {
      console.warn('⚠️ Token no válido o mal formado');
      localStorage.removeItem('token');
    }
  }, []);

  if (role === null) {
    return <div className="p-8 text-white">Cargando menú...</div>;
  }

  return (
    <div className="flex">
      <Sidebar role={role} />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold">Bienvenido a la Biblioteca Virtual</h1>
        <p className="text-gray-600 mt-2">
          Estás autenticado como: <strong>{role}</strong>
        </p>
      </main>
    </div>
  );
};

export default Home;
