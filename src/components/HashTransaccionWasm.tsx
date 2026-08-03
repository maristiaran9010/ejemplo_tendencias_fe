import { useState } from 'react';

interface TransaccionApi {
  id: string;
  simbolo: string;
  tipo: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  fecha: string;
  fuente: string;
}

interface ResultadoHash {
  hash: string;
  tiempoMs: number;
  transaccionString: string;
}

export function HashTransaccionWasm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultado, setResultado] = useState<ResultadoHash | null>(null);

  async function calcularHashTransaccion() {
    setLoading(true);
    setError(null);

    try {
      const transaccionRes = await fetch('/api/transaccion');
      if (!transaccionRes.ok) {
        throw new Error(`No se pudo descargar la transaccion: ${transaccionRes.status}`);
      }

      const transaccion = (await transaccionRes.json()) as TransaccionApi;
      const transaccionString = JSON.stringify(transaccion);

      const sha256 = (await import('sha256-wasm')).default;
      await sha256.ready();

      const inicio = performance.now();
      const hash = sha256().update(transaccionString).digest('hex') as string;
      const fin = performance.now();
      const tiempoMs = fin - inicio;

      console.log('SHA-256 transaccion:', hash);
      console.log('Tiempo de ejecucion (ms):', tiempoMs);

      setResultado({ hash, tiempoMs, transaccionString });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado al calcular hash.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="titulo-hash-wasm" className="mt-8">
      <h2 id="titulo-hash-wasm" className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
        Hash SHA-256 (WASM)
      </h2>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-4">
        <p className="text-sm text-gray-300">
          Descarga una transaccion cripto desde la API, espera a que el modulo WASM este listo y calcula su hash SHA-256.
        </p>

        <button
          type="button"
          onClick={calcularHashTransaccion}
          disabled={loading}
          className="w-full sm:w-fit px-4 py-2 rounded-lg font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Calculando hash...' : 'Calcular hash de transaccion'}
        </button>

        {error && <p className="text-sm text-red-400">{error}</p>}

        {resultado && (
          <div className="grid gap-2 text-sm">
            <p className="text-gray-300">
              <span className="font-semibold text-white">Tiempo exacto:</span>{' '}
              {resultado.tiempoMs.toFixed(4)} ms
            </p>
            <p className="text-gray-300 break-all">
              <span className="font-semibold text-white">Hash SHA-256:</span>{' '}
              {resultado.hash}
            </p>
            <p className="text-gray-500 break-all">
              <span className="font-semibold">Datos hasheados:</span>{' '}
              {resultado.transaccionString}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}