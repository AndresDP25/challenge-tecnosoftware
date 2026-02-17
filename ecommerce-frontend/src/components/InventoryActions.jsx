import { useState } from 'react';
import api from '../services/api';

function InventoryActions() {
  const [inventoryId, setInventoryId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Para crear inventario
  const [variationId, setVariationId] = useState('1');
  const [countryCode, setCountryCode] = useState('ARG');
  const [initialQty, setInitialQty] = useState('100');

  const createInventory = async () => {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const response = await api.post('/inventory', {
        productVariationId: parseInt(variationId),
        countryCode: countryCode,
        quantity: parseInt(initialQty),
      });
      setMessage(`✅ Inventario creado con ID: ${response.data.data.id}`);
      setInventoryId(response.data.data.id.toString());
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear inventario');
    }
    setLoading(false);
  };

  const updateInventory = async () => {
    if (!inventoryId || !quantity) {
      setError('Completa ID y cantidad');
      return;
    }
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await api.patch(`/inventory/${inventoryId}`, { quantity: parseInt(quantity) });
      setMessage(`✅ Inventario actualizado a ${quantity} unidades! Evento emitido.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar inventario');
    }
    setLoading(false);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-2">📊 Inventario</h2>
      <p className="text-gray-400 text-sm mb-4">
        Dispara evento <code className="bg-gray-700 px-1 rounded">inventory.updated</code>
      </p>
      
      <div className="mb-6">
        <h4 className="font-medium mb-2 text-gray-300">Crear Inventario:</h4>
        <div className="flex flex-wrap gap-2">
          <input
            type="number"
            placeholder="Variation ID"
            value={variationId}
            onChange={(e) => setVariationId(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 w-28 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            placeholder="País"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 w-20 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="number"
            placeholder="Cantidad"
            value={initialQty}
            onChange={(e) => setInitialQty(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 w-24 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button 
            onClick={createInventory}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white px-4 py-2 rounded transition"
          >
            Crear
          </button>
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-2 text-gray-300">Actualizar Inventario:</h4>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="ID Inventario"
            value={inventoryId}
            onChange={(e) => setInventoryId(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 w-28 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <input
            type="number"
            placeholder="Nueva cantidad"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-400 w-28 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <button 
            onClick={updateInventory}
            disabled={loading}
            className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-800 text-white px-4 py-2 rounded transition"
          >
            Actualizar
          </button>
        </div>
      </div>

      {message && (
        <p className="mt-4 text-green-400">{message}</p>
      )}
      {error && (
        <p className="mt-4 text-red-400">{error}</p>
      )}
    </div>
  );
}

export default InventoryActions;
