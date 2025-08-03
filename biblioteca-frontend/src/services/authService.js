import { jwtDecode } from 'jwt-decode'; // ✅ Cambio aquí

const API_URL = import.meta.env.VITE_API_URL;
const TOKEN_KEY = 'token';

export const registrarUsuario = async (datos) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    throw new Error('Error al registrar usuario');
  }

  const data = await response.json();
  guardarToken(data.token);
  return obtenerUsuario();
};

export const loginUsuario = async (credenciales) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credenciales),
  });

  if (!response.ok) {
    throw new Error('Credenciales inválidas');
  }

  const data = await response.json();
  guardarToken(data.token);
  return obtenerUsuario();
};

export const guardarToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const obtenerToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const eliminarToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const obtenerUsuario = () => {
  const token = obtenerToken();
  if (!token) return null;
  try {
    return jwtDecode(token); // ✅ usa correctamente jwtDecode
  } catch (e) {
    return null;
  }
};

export const estaAutenticado = () => {
  return !!obtenerToken();
};
