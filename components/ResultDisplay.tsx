import React from 'react';
import { StepCard } from './StepCard';
import type { SimplificationResult } from '../types';
import { SyntaxHighlighter } from './SyntaxHighlighter';

interface ResultDisplayProps {
  result: SimplificationResult | null;
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="animate-pulse space-y-6">
    <div className="h-8 w-3/4 rounded-md bg-slate-200"></div>
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="h-24 w-full rounded-lg bg-slate-200"></div>
      ))}
    </div>
  </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!result) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Expresión Simplificada</h2>
        <div className="mt-2 rounded-xl bg-white p-4 shadow-md ring-1 ring-gray-900/5">
          <p className="text-2xl font-semibold">
            <SyntaxHighlighter expression={result.simplifiedExpression} />
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Pasos de Simplificación</h2>
        <div className="mt-2 flow-root">
          <ul className="-my-4">
            {result.steps.map((step, index) => (
              <li key={step.stepNumber} className="py-4">
                <StepCard step={step} isLast={index === result.steps.length - 1} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
