import { useState } from 'react';
import api from '../services/api';

// Pasos del flujo
const STEP = {
  CREATE: 1,
  DETAILS: 2,
  ACTIVATE: 3,
};

function ProductActions() {
  const [step, setStep] = useState(STEP.CREATE);
  const [productId, setProductId] = useState('');
  const [categoryId, setCategoryId] = useState('1');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Campos de detalles
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [variationType, setVariationType] = useState('NONE');
  const [description, setDescription] = useState('');
  const [about, setAbout] = useState('');

  // Detalles específicos por categoría (Computers)
  const [brand, setBrand] = useState('');
  const [series, setSeries] = useState('');
  const [capacity, setCapacity] = useState('256');
  const [capacityUnit, setCapacityUnit] = useState('GB');
  const [capacityType, setCapacityType] = useState('SSD');

  const clearMessages = () => {
    setMessage('');
    setError('');
  };

  // ── PASO 1: Crear producto ──────────────────────────────────────
  const createProduct = async () => {
    clearMessages();
    setLoading(true);
    try {
      const response = await api.post('/product/create', {
        categoryId: parseInt(categoryId),
      });
      const newId = response.data.data.id;
      setProductId(newId.toString());
      setMessage(`✅ Producto creado con ID: ${newId}. Ahora completá los detalles.`);
      setStep(STEP.DETAILS);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear producto');
    }
    setLoading(false);
  };

  // ── PASO 2: Agregar detalles ────────────────────────────────────
  const addDetails = async () => {
    clearMessages();

    // Validaciones básicas en el frontend
    if (!title || !code || !description || !about) {
      setError('Todos los campos son requeridos');
      return;
    }

    setLoading(true);

    // Construir el objeto "details" según la categoría
    let details;
    if (categoryId === '1') {
      // Computers
      if (!brand || !series || !capacity) {
        setError('Completá todos los campos de Computadora');
        setLoading(false);
        return;
      }
      details = {
        category: 'Computers',
        brand,
        series,
        capacity: parseInt(capacity),
        capacityUnit,
        capacityType,
      };
    } else {
      // Fashion / Test
      details = { test: true };
    }

    try {
      await api.post(`/product/${productId}/details`, {
        title,
        code,
        variationType,
        description,
        about: about.split(',').map((s) => s.trim()).filter(Boolean),
        details,
      });
      setMessage(`✅ Detalles guardados! Ahora podés activar el producto.`);
      setStep(STEP.ACTIVATE);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          JSON.stringify(err.response?.data) ||
          'Error al guardar detalles',
      );
    }
    setLoading(false);
  };

  // ── PASO 3: Activar producto ────────────────────────────────────
  const activateProduct = async () => {
    clearMessages();
    setLoading(true);
    try {
      await api.post(`/product/${productId}/activate`);
      setMessage(
        `🎉 Producto ${productId} activado! Evento "product.activated" emitido. Revisá los logs.`,
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Error al activar producto');
    }
    setLoading(false);
  };

  const reset = () => {
    setStep(STEP.CREATE);
    setProductId('');
    setCategoryId('1');
    setTitle('');
    setCode('');
    setVariationType('NONE');
    setDescription('');
    setAbout('');
    setBrand('');
    setSeries('');
    setCapacity('256');
    setCapacityUnit('GB');
    setCapacityType('SSD');
    clearMessages();
  };

  // ── Indicador de pasos ──────────────────────────────────────────
  const StepIndicator = () => (
    <div className="flex items-center mb-6">
      {[
        { n: 1, label: 'Crear' },
        { n: 2, label: 'Detalles' },
        { n: 3, label: 'Activar' },
      ].map(({ n, label }, i) => (
        <div key={n} className="flex items-center">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors
              ${step === n ? 'bg-orange-500 text-white' : step > n ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-400'}`}
          >
            {step > n ? '✓' : n}
          </div>
          <span
            className={`ml-1 text-sm ${step === n ? 'text-white font-semibold' : step > n ? 'text-green-400' : 'text-gray-500'}`}
          >
            {label}
          </span>
          {i < 2 && <div className="mx-3 h-px w-8 bg-gray-600" />}
        </div>
      ))}

      {step === STEP.ACTIVATE && (
        <button
          onClick={reset}
          className="ml-auto text-xs text-gray-400 hover:text-gray-200 underline"
        >
          Crear otro
        </button>
      )}
    </div>
  );

  // ── Render ──────────────────────────────────────────────────────
  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-1">📦 Productos</h2>
      <p className="text-gray-400 text-sm mb-4">
        Dispara evento{' '}
        <code className="bg-gray-700 px-1 rounded">product.activated</code>
      </p>

      <StepIndicator />

      {/* ── PASO 1 ── */}
      {step === STEP.CREATE && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Categoría</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
            >
              <option value="1">Categoría 1 — Computers</option>
              <option value="2">Categoría 2 — Fashion</option>
            </select>
          </div>
          <button
            onClick={createProduct}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-2 px-4 rounded transition"
          >
            {loading ? 'Creando...' : 'Crear Producto →'}
          </button>
        </div>
      )}

      {/* ── PASO 2 ── */}
      {step === STEP.DETAILS && (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 bg-gray-700 px-3 py-1 rounded">
            Producto ID: <strong className="text-white">#{productId}</strong>
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Título *</label>
              <input
                type="text"
                placeholder="ej: Laptop Pro X"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Código *</label>
              <input
                type="text"
                placeholder="ej: LAPTOP-001"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Tipo de Variación</label>
            <select
              value={variationType}
              onChange={(e) => setVariationType(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="NONE">NONE — Sin variaciones</option>
              <option value="OnlySize">OnlySize — Solo talla</option>
              <option value="OnlyColor">OnlyColor — Solo color</option>
              <option value="SizeAndColor">SizeAndColor — Talla y color</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Descripción *</label>
            <textarea
              placeholder="ej: Laptop de alto rendimiento para profesionales"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Características (separadas por coma) *
            </label>
            <input
              type="text"
              placeholder="ej: Rápido, Liviano, Durable"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Detalles específicos por categoría */}
          {categoryId === '1' && (
            <div className="border border-gray-600 rounded p-3 bg-gray-700/50">
              <p className="text-xs text-orange-400 font-semibold mb-2">
                🖥️ Detalles de Computadora
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Marca *</label>
                  <input
                    type="text"
                    placeholder="ej: Dell"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Serie *</label>
                  <input
                    type="text"
                    placeholder="ej: Inspiron 15"
                    value={series}
                    onChange={(e) => setSeries(e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Capacidad</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Unidad</label>
                  <select
                    value={capacityUnit}
                    onChange={(e) => setCapacityUnit(e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="GB">GB</option>
                    <option value="TB">TB</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs text-gray-400 mb-1">Tipo de almacenamiento</label>
                  <select
                    value={capacityType}
                    onChange={(e) => setCapacityType(e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-2 py-1.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="SSD">SSD</option>
                    <option value="HD">HD</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={addDetails}
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold py-2 px-4 rounded transition"
          >
            {loading ? 'Guardando...' : 'Guardar Detalles →'}
          </button>
        </div>
      )}

      {/* ── PASO 3 ── */}
      {step === STEP.ACTIVATE && (
        <div className="space-y-4">
          <p className="text-xs text-gray-400 bg-gray-700 px-3 py-1 rounded">
            Producto ID: <strong className="text-white">#{productId}</strong>
          </p>
          <div className="bg-green-900/30 border border-green-700 rounded p-3 text-sm text-green-300">
            ✅ Producto creado y con detalles completos. Listo para activar.
          </div>
          <button
            onClick={activateProduct}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-bold py-2 px-4 rounded transition"
          >
            {loading ? 'Activando...' : '🚀 Activar Producto'}
          </button>
        </div>
      )}

      {message && <p className="mt-4 text-green-400 text-sm">{message}</p>}
      {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}
    </div>
  );
}

export default ProductActions;
