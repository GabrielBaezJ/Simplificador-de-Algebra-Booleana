import React, { useState, useCallback } from 'react';
import { BooleanInputForm } from './components/BooleanInputForm';
import { ResultDisplay } from './components/ResultDisplay';
import { simplifyBooleanExpression } from './services/geminiService';
import type { SimplificationResult } from './types';

const App: React.FC = () => {
  const [expression, setExpression] = useState<string>("A*B + A*B' + A'*C");
  const [results, setResults] = useState<SimplificationResult[] | null>(null);
  const [selectedSolutionIndex, setSelectedSolutionIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (submittedExpression: string) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setSelectedSolutionIndex(null);

    try {
      const simplificationResults = await simplifyBooleanExpression(submittedExpression);
      if (simplificationResults && simplificationResults.length > 0) {
        setResults(simplificationResults);
        setSelectedSolutionIndex(0); // Select the first solution by default
      } else {
        setResults(null);
        setError("No se encontraron soluciones para la expresión proporcionada.");
      }
    } catch (err) {
      console.error(err);
      setError("Falló la simplificación de la expresión. Revisa la consola para más detalles o intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-slate-50 font-sans text-slate-800">
      <main className="w-full max-w-4xl px-4 py-8 md:py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Simplificador de Álgebra Booleana
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Introduce una expresión Booleana para ver su forma simplificada y la lógica paso a paso detrás de ella.
          </p>
        </div>

        <div className="mt-10">
          <BooleanInputForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            expression={expression}
            setExpression={setExpression}
          />
        </div>
        
        {error && (
          <div className="mt-8 rounded-md border border-red-300 bg-red-50 p-4 text-center text-red-700">
            <p>{error}</p>
          </div>
        )}

        {results && results.length > 0 && !isLoading && (
          <div className="mt-8 text-center">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Soluciones encontradas</h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {results.map((solution, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSolutionIndex(index)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    selectedSolutionIndex === index
                      ? 'bg-indigo-600 text-white shadow-md focus:ring-indigo-500'
                      : 'bg-white text-slate-700 hover:bg-slate-100 ring-1 ring-gray-900/10'
                  }`}
                  aria-pressed={selectedSolutionIndex === index}
                >
                  {solution.simplifiedExpression}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <ResultDisplay result={results && selectedSolutionIndex !== null ? results[selectedSolutionIndex] : null} isLoading={isLoading} />
        </div>
        
        <footer className="mt-16 text-center text-sm text-slate-500">
          <p>Potenciado por la API Gemini de Google</p>
        </footer>
      </main>
    </div>
  );
};

export default App;