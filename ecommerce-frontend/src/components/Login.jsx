import { useState } from 'react';
import api from '../services/api';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email y contraseña son requeridos');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const token = response.data.data.accessToken;
      localStorage.setItem('token', token);
      onLogin(email);
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
    }
    setLoading(false);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-2 text-center">Iniciar sesión</h2>
      <p className="text-gray-400 text-sm text-center mb-6">
        Ingresa tus credenciales para acceder
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">Email</label>
          <input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Contraseña</label>
          <input
            type="password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded transition"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Ingresando...
            </span>
          ) : (
            'Iniciar sesión'
          )}
        </button>
      </form>

      {/* Info para el demo */}
      <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg text-sm">
        <p className="text-gray-400 mb-2">📌 <strong>Para probar:</strong></p>
        <p className="text-gray-300">
          Usuario: <code className="bg-gray-700 px-1 rounded">admin@admin.com</code>
        </p>
        <p className="text-gray-300">
          Contraseña: <code className="bg-gray-700 px-1 rounded">12345678</code>
        </p>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-400 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
}

export default Login;
