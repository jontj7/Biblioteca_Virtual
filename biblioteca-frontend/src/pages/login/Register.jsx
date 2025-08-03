import { useState } from 'react';
import { registrarUsuario } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await registrarUsuario({ nombre, correo, password });
      setMensaje('✅ Usuario registrado correctamente');
      setError('');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMensaje('');
      setError('❌ Error al registrar usuario');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleRegister} className="bg-gray-800 p-8 rounded shadow-md w-96 space-y-4">
        <h2 className="text-2xl font-bold text-center">Registrarse</h2>
        {mensaje && <p className="text-green-500 text-center">{mensaje}</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input
          type="text"
          placeholder="Nombre"
          className="w-full p-2 rounded bg-gray-700"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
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
        <button className="bg-green-600 hover:bg-green-700 w-full p-2 rounded">
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Register;
