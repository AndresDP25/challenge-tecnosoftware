import { useState } from 'react';
import api from '../services/api';

function Register({ onRegisterSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validaciones básicas
    if (!email || !password) {
      setError('Email y contraseña son requeridos');
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      setLoading(false);
      return;
    }

    try {
      await api.post('/auth/register', { email, password });
      setRegistered(true);

      // Después de 2 segundos, ir al login
      setTimeout(() => {
        onRegisterSuccess && onRegisterSuccess();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar');
    }
    setLoading(false);
  };

  // Mostrar mensaje de éxito
  if (registered) {
    return (
      <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-semibold text-green-400 mb-2">
            ¡Registro exitoso!
          </h2>
          <p className="text-gray-300 mb-2">
            Tu cuenta ha sido creada correctamente.
          </p>
          <p className="text-sm text-gray-400">
            Redirigiendo al login...
          </p>
          <div className="mt-4">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-2 text-center">Crear cuenta</h2>
      <p className="text-gray-400 text-sm text-center mb-6">
        Ingresa tus datos para registrarte
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Email</label>
          <input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded transition"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Registrando...
            </span>
          ) : (
            'Crear cuenta'
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-400 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}

export default Register;
