import React, { useState, useEffect } from 'react';
import { Loader } from './Loader';

const validateExpression = (expr: string): string | null => {
  if (!expr.trim()) {
    return null; // No mostrar errores en un campo de entrada vacío en tiempo real
  }
  
  // Encuentra todos los caracteres que no están permitidos
  const invalidChars = expr.match(/[^A-Za-z0-9\s()+'*]/g);
  if (invalidChars) {
    const uniqueInvalidChars = [...new Set(invalidChars)];
    return `Caracteres no permitidos encontrados: ${uniqueInvalidChars.join(', ')}. Solo se permiten letras, números, (), +, *, y '`;
  }

  const openParen = (expr.match(/\(/g) || []).length;
  const closeParen = (expr.match(/\)/g) || []).length;
  if (openParen !== closeParen) {
    return 'Paréntesis no coincidentes.';
  }
  if (/[+*]\s*[+*]/.test(expr)) {
    return 'Operadores consecutivos no son válidos.';
  }
  if (/^\s*[+*]/.test(expr) || /[+*]\s*$/.test(expr)) {
    return 'La expresión no puede comenzar o terminar con un operador.';
  }
  if (/\(\s*[+*]/.test(expr) || /[+*]\s*\)/.test(expr)) {
    return 'Uso inválido de operadores junto a paréntesis.';
  }
  if (/\(\s*\)/.test(expr)) {
    return 'Paréntesis vacíos no son válidos.';
  }
  return null;
};

interface BooleanInputFormProps {
  onSubmit: (expression: string) => void;
  isLoading: boolean;
  expression: string;
  setExpression: (value: string) => void;
}

export const BooleanInputForm: React.FC<BooleanInputFormProps> = ({
  onSubmit,
  isLoading,
  expression,
  setExpression,
}) => {
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setValidationError(validateExpression(expression));
  }, [expression]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!expression.trim()) {
      setValidationError('La expresión no puede estar vacía.');
      return;
    }
    const error = validateExpression(expression);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError(null);
    onSubmit(expression);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col sm:flex-row items-center gap-2 rounded-xl bg-white p-2 shadow-lg ring-1 ring-gray-900/5">
          <input
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="ej., A*B + A*(B+C)"
            className={`w-full flex-grow appearance-none rounded-lg bg-transparent px-4 py-2 text-slate-700 placeholder:text-slate-400 focus:outline-none sm:text-sm ${
              validationError ? 'ring-2 ring-red-400 focus:ring-red-400' : 'focus:ring-2 focus:ring-indigo-500'
            }`}
            disabled={isLoading}
            aria-label="Expresión Booleana"
            aria-invalid={!!validationError}
            aria-describedby="expression-error"
          />
          <button
            type="submit"
            className="flex h-10 w-full sm:w-auto items-center justify-center rounded-lg bg-slate-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-400"
            disabled={isLoading || !!validationError || !expression.trim()}
          >
            {isLoading ? <Loader /> : 'Simplificar'}
          </button>
        </div>
      </form>
      {validationError && (
        <p id="expression-error" className="mt-2 text-sm text-red-600" role="alert">
          {validationError}
        </p>
      )}
    </div>
  );
};