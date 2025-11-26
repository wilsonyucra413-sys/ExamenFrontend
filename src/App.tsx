import { useState } from 'react';

interface CombinadoDTO {
  clienteCi: number;
  montoTotal: number;
  montoPagado: number;
  deuda: number;
  pagada: boolean;
}



export function App() {

  const [codigo, setCodigo] = useState<string>('');

  const [datosCombinados, setDatosCombinados] = useState<CombinadoDTO | null>(null);

  const [cargando, setCargando] = useState<boolean>(false);

  const [error, setError] = useState<string | null>(null);

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault();

    setCargando(true);
    setError(null);
    setDatosCombinados(null);

    if (!codigo) {
      setError("Por favor, introduce un código.");
      setCargando(false);
      return;
    }

    try {

      const url = `https://examenbackend-sbpy.onrender.com/api/Combinado/${codigo}`;
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        const errorData = await respuesta.json();
        throw new Error(errorData.error || `No se encontraron datos para el código ${codigo}.`);
      }

      const dataJson: CombinadoDTO = await respuesta.json();
      setDatosCombinados(dataJson); // Guardamos los datos.

    } catch (err: any) {
      setError(err.message); 
    } finally {
      setCargando(false); 
    }
  };



  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Consultar Estado de Factura</h1>

      <form onSubmit={handleBuscar}>
        <input
          type="number"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="Introduce el código de factura"
          style={{ padding: '8px', marginRight: '8px' }}
        />
        <button type="submit" disabled={cargando} style={{ padding: '8px' }}>
          {cargando ? 'Consultando...' : 'Consultar'}
        </button>
      </form>

      <hr style={{ margin: '2rem 0' }} />

      {/* Mostramos el contenido según el estado actual */}
      
      {cargando && <h2>Cargando...</h2>}

      {error && <h2 style={{ color: 'red' }}>Error: {error}</h2>}

      {datosCombinados && (
        <div>
          <h2>Resultado de la Consulta</h2>
          <div style={{ backgroundColor: '#f4f4f4', padding: '1rem', borderRadius: '8px' }}>
            <p><strong>CI del Cliente:</strong> {datosCombinados.clienteCi}</p>
            <p><strong>Monto Total de la Factura:</strong> ${datosCombinados.montoTotal.toFixed(2)}</p>
            <p><strong>Monto Pagado:</strong> ${datosCombinados.montoPagado.toFixed(2)}</p>
            <p style={{ color: datosCombinados.deuda > 0 ? 'orange' : 'green', fontWeight: 'bold' }}>
              <strong>Deuda Pendiente:</strong> ${datosCombinados.deuda.toFixed(2)}
            </p>
            <p><strong>Factura Pagada:</strong> 
              <span style={{ 
                color: datosCombinados.pagada ? 'green' : 'red', 
                fontWeight: 'bold' 
              }}>
                {datosCombinados.pagada ? ' Sí' : ' No'}
              </span>
            </p>
          </div>
        </div>
      )}

    </div>
  );
}