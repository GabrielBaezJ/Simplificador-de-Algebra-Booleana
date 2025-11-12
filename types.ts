
export interface SimplificationStep {
  stepNumber: number;
  expression: string;
  theorem: string;
  explanation: string;
  theoremDefinition: string;
}

export interface SimplificationResult {
  simplifiedExpression: string;
  steps: SimplificationStep[];
}
