import React, { useState } from 'react';
import type { SimplificationStep } from '../types';
import { SyntaxHighlighter } from './SyntaxHighlighter';

interface StepCardProps {
  step: SimplificationStep;
  isLast: boolean;
}

const ArrowDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
    </svg>
  );

const InfoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 ml-1.5 text-indigo-400 group-hover:text-indigo-600 transition-colors">
        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
    </svg>
);

export const StepCard: React.FC<StepCardProps> = ({ step, isLast }) => {
  const [isInfoVisible, setIsInfoVisible] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-start space-x-4">
        <div className="flex flex-col items-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg font-bold text-slate-600 ring-8 ring-white">
            {step.stepNumber}
            </span>
            {!isLast && (
                <div className="mt-4 flex h-full min-h-16 w-px items-center justify-center bg-slate-200">
                </div>
            )}
        </div>

        <div className="min-w-0 flex-1 rounded-xl bg-white p-5 shadow-md ring-1 ring-gray-900/5">
          <div
            className="relative text-sm"
            onMouseEnter={() => setIsInfoVisible(true)}
            onMouseLeave={() => setIsInfoVisible(false)}
          >
            <div
                className="group inline-flex cursor-pointer items-center text-left font-medium text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md"
                tabIndex={0}
                onFocus={() => setIsInfoVisible(true)}
                onBlur={() => setIsInfoVisible(false)}
                aria-describedby={`tooltip-${step.stepNumber}`}
            >
                {step.theorem}
                <InfoIcon />
            </div>
            <div
                id={`tooltip-${step.stepNumber}`}
                role="tooltip"
                className={`absolute left-0 top-full z-10 mt-2 w-full max-w-xs rounded-lg bg-slate-800 p-3 text-sm font-normal text-white shadow-lg transition-all duration-200 ease-in-out sm:max-w-sm ${
                    isInfoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
            >
                <p>{step.theoremDefinition}</p>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-lg break-all">
              <SyntaxHighlighter expression={step.expression} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{step.explanation}</p>
          </div>
        </div>
      </div>
      {!isLast && (
        <div className="absolute left-4 top-full mt-4 flex justify-center w-6">
            <ArrowDownIcon />
        </div>
      )}
    </div>
  );
};
