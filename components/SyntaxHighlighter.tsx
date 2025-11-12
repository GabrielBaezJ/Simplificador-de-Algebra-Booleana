import React from 'react';

interface SyntaxHighlighterProps {
  expression: string;
}

/**
 * Un componente que toma una cadena de expresión booleana y le aplica resaltado de sintaxis.
 * Divide la expresión por operadores y paréntesis, y luego aplica estilos a cada parte.
 */
export const SyntaxHighlighter: React.FC<SyntaxHighlighterProps> = ({ expression }) => {
  // Divide la expresión por los tokens de interés, manteniendo los delimitadores en el arreglo resultante.
  const parts = expression.split(/([+*'()])/);

  return (
    <span aria-label={`Expresión: ${expression}`}>
      {parts.map((part, index) => {
        if (!part) return null; // Ignora cualquier cadena vacía resultante de la división.

        if (part === '+' || part === '*') {
          // Estilo para operadores (OR, AND)
          return <span key={index} className="font-bold text-indigo-600">{part}</span>;
        }
        if (part === "'") {
          // Estilo para el operador de negación (NOT)
          return <span key={index} className="font-bold text-amber-600">{part}</span>;
        }
        if (part === '(' || part === ')') {
          // Estilo para paréntesis
          return <span key={index} className="font-semibold text-slate-500">{part}</span>;
        }
        // Estilo predeterminado para variables y espacios en blanco
        return <span key={index} className="font-semibold text-slate-900">{part}</span>;
      })}
    </span>
  );
};
