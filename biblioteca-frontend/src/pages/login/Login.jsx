import { useState } from 'react';
import { loginUsuario, obtenerUsuario } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginUsuario({ correo, password });
      const usuario = obtenerUsuario();

      // Redirigir según el rol
      if (usuario.roles.includes('ADMIN')) {
        navigate('/home'); // También puede ser /admin si haces una vista aparte
      } else {
        navigate('/home');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleLogin} className="bg-gray-800 p-8 rounded shadow-md w-96 space-y-4">
        <h2 className="text-2xl font-bold text-center">Iniciar Sesión</h2>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input
          type="email"
          placeholder="Correo"
          className="w-full p-2 rounded bg-gray-700"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-2 rounded bg-gray-700"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-blue-600 hover:bg-blue-700 w-full p-2 rounded">
          Entrar
        </button>
      </form>
    </div>
  );
};

export default Login;
