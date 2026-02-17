import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import ProductActions from './components/ProductActions';
import InventoryActions from './components/InventoryActions';
import AuditLogs from './components/AuditLogs';

function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login'); // 'login' o 'register'

  const handleLogin = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setAuthMode('login'); // Volver al login al cerrar sesión
  };

  const handleRegisterSuccess = () => {
    // Después de registrarse, ir al login
    setAuthMode('login');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header siempre visible */}
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">🛒 E-commerce Demo</h1>
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">
                Hola, <span className="text-white font-medium">{user}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-sm transition"
              >
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {/* ══════════════════════════════════════════════════════════ */}
        {/* USUARIO NO LOGUEADO: Mostrar Login/Register */}
        {/* ══════════════════════════════════════════════════════════ */}
        {!user ? (
          <div className="max-w-md mx-auto mt-10">
            {/* Tabs de Login / Register */}
            <div className="flex mb-6">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-3 text-center font-semibold transition border-b-2 ${
                  authMode === 'login'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-gray-700 text-gray-500 hover:text-gray-300'
                }`}
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-3 text-center font-semibold transition border-b-2 ${
                  authMode === 'register'
                    ? 'border-green-500 text-green-400'
                    : 'border-gray-700 text-gray-500 hover:text-gray-300'
                }`}
              >
                Registrarse
              </button>
            </div>

            {/* Formulario según el tab activo */}
            {authMode === 'login' ? (
              <Login onLogin={handleLogin} />
            ) : (
              <Register onRegisterSuccess={handleRegisterSuccess} />
            )}

          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════ */
          /* USUARIO LOGUEADO: Mostrar la aplicación */
          /* ══════════════════════════════════════════════════════════ */
          <div className="space-y-6">
            {/* Bienvenida */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Panel de Administración</h2>
              <p className="text-gray-400">
                Gestiona productos e inventario. Cada acción genera eventos que se registran automáticamente.
              </p>
            </div>

            {/* Grid de acciones */}
            <div className="grid md:grid-cols-2 gap-6">
              <ProductActions />
              <InventoryActions />
            </div>

            {/* Logs de auditoría */}
            <AuditLogs />

            {/* Instrucciones */}
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">📝 Cómo probar los eventos:</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm">
                <li>
                  <strong>Crear y activar producto</strong> → Dispara{' '}
                  <code className="bg-gray-700 px-1 rounded">product.activated</code>
                </li>
                <li>
                  <strong>Actualizar inventario</strong> → Dispara{' '}
                  <code className="bg-gray-700 px-1 rounded">inventory.updated</code>
                </li>
                <li>
                  <strong>Cerrar sesión y registrar usuario nuevo</strong> → Dispara{' '}
                  <code className="bg-gray-700 px-1 rounded">user.registered</code>
                </li>
                <li>
                  <strong>Click en "Refrescar"</strong> en los logs para ver los eventos
                </li>
              </ol>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
