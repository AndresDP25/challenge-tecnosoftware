import { useState, useEffect } from 'react';
import api from '../services/api';

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const response = await api.get('/audit');
      setLogs(response.data.data || []);
    } catch (err) {
      console.error('Error fetching logs:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">📋 Logs de Auditoría</h2>
        <button 
          onClick={fetchLogs}
          disabled={loading}
          className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 text-white px-4 py-2 rounded transition flex items-center gap-2"
        >
          🔄 {loading ? 'Cargando...' : 'Refrescar'}
        </button>
      </div>

      <p className="text-gray-400 text-sm mb-4">
        Muestra todos los eventos del sistema en tiempo real
      </p>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-700">
              <th className="px-4 py-3 rounded-tl-lg font-semibold">Evento</th>
              <th className="px-4 py-3 font-semibold">Descripción</th>
              <th className="px-4 py-3 rounded-tr-lg font-semibold">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, index) => (
              <tr 
                key={log.id} 
                className={`border-b border-gray-700 ${index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-750'}`}
              >
                <td className="px-4 py-3">
                  <span className={`inline-block px-2 py-1 rounded text-sm font-medium ${
                    log.eventType === 'user.registered' ? 'bg-green-900 text-green-300' :
                    log.eventType === 'product.activated' ? 'bg-orange-900 text-orange-300' :
                    log.eventType === 'inventory.updated' ? 'bg-cyan-900 text-cyan-300' :
                    'bg-gray-700 text-gray-300'
                  }`}>
                    {log.eventType}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-300">
                  {log.description}
                </td>
                <td className="px-4 py-3 text-gray-400 text-sm">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {logs.length === 0 && !loading && (
        <div className="text-center py-8 text-gray-500">
          No hay logs todavía. Registra un usuario o activa un producto.
        </div>
      )}
    </div>
  );
}

export default AuditLogs;
