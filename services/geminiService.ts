import { GoogleGenAI, Type } from "@google/genai";
import type { SimplificationResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    solutions: {
      type: Type.ARRAY,
      description: 'Un arreglo de posibles simplificaciones para la expresión booleana.',
      items: {
        type: Type.OBJECT,
        properties: {
          simplifiedExpression: {
            type: Type.STRING,
            description: 'La expresión booleana final y completamente simplificada para esta solución.',
          },
          steps: {
            type: Type.ARRAY,
            description: 'Un arreglo de objetos que detallan cada paso del proceso de simplificación.',
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER, description: 'El número secuencial del paso.' },
                expression: { type: Type.STRING, description: 'El estado de la expresión en este paso.' },
                theorem: { type: Type.STRING, description: 'El nombre del teorema booleano aplicado.' },
                explanation: { type: Type.STRING, description: 'Una breve explicación de cómo se aplicó el teorema.' },
                theoremDefinition: { type: Type.STRING, description: 'Una breve y concisa definición del teorema booleano aplicado.' },
              },
              required: ['stepNumber', 'expression', 'theorem', 'explanation', 'theoremDefinition'],
            },
          },
        },
        required: ['simplifiedExpression', 'steps'],
      },
    },
  },
  required: ['solutions'],
};

export async function simplifyBooleanExpression(expression: string): Promise<SimplificationResult[]> {
  const prompt = `
    Eres un experto en álgebra de Boole. Tu tarea es simplificar la siguiente expresión booleana y proporcionar múltiples rutas de simplificación distintas si existen (hasta 3), cada una con una explicación detallada paso a paso del proceso. Asegúrate de que cada paso siga lógicamente al anterior y que la simplificación final sea la forma más simple posible.

    Expresión Booleana: "${expression}"

    Proporciona la salida en un formato JSON estructurado de acuerdo con el esquema proporcionado.
    - Si solo hay una forma de simplificar, proporciona solo esa.
    - Cada solución debe seguir las leyes estándar del álgebra de Boole (Conmutativa, Asociativa, Distributiva, Idempotente, De Morgan, etc.).
    - Para cada solución, comienza con la expresión original como paso 1.
    - Aplica un teorema o ley por paso hasta que la expresión ya no pueda ser simplificada.
    - Indica claramente el teorema utilizado para cada transformación.
    - Para cada teorema, proporciona también una breve y concisa definición del mismo.
    - Usa la notación estándar del álgebra de Boole:
      - Usa ' para NOT (ej., A').
      - Usa + para OR.
      - Usa * para AND (o yuxtaposición, ej., AB).
  `;

  let responseText = ''; // Declare here for access in the catch block

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    responseText = response.text.trim();
    if (!responseText) {
        throw new Error("La API devolvió una respuesta vacía, lo que puede indicar una expresión no válida.");
    }

    const parsedJson = JSON.parse(responseText);
    
    if (parsedJson && Array.isArray(parsedJson.solutions)) {
        return parsedJson.solutions as SimplificationResult[];
    } else {
        throw new Error("La estructura JSON recibida de la API no es válida.");
    }
  } catch (error) {
    console.error("Error al llamar a la API de Gemini:", error);

    // If JSON.parse fails, the model likely responded with a plain text error
    // because the input expression was invalid. We can show that text to the user.
    if (error instanceof SyntaxError && responseText) {
      throw new Error(`La API no pudo procesar la expresión. Razón: ${responseText}`);
    }
    
    // For other errors, provide a more general message but still hint at the cause.
    if (error instanceof Error) {
      const lowerCaseMessage = error.message.toLowerCase();
      if (lowerCaseMessage.includes('bad request') || lowerCaseMessage.includes('400')) {
        throw new Error('La API indicó un problema con la solicitud. Por favor, revisa la sintaxis de la expresión.');
      }
    }

    // Generic fallback for network issues, server errors, etc.
    throw new Error("Falló la comunicación con el servicio de IA. Por favor, intenta de nuevo más tarde.");
  }
}