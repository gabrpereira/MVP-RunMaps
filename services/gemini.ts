
import { GoogleGenAI } from "@google/genai";

/**
 * Limpa o texto gerado pela IA para remover caracteres especiais de formatação Markdown
 * (como **, ##, _, etc) que podem poluir a interface visual.
 */
function cleanAIRapport(text: string): string {
  if (!text) return "";
  
  return text
    // Remove marcações de negrito e itálico (asteriscos e sublinhados)
    .replace(/[*_]{1,3}/g, '')
    // Remove cabeçalhos de estilo Markdown (hashes no início da linha)
    .replace(/^[#]{1,6}\s?/gm, '')
    // Substitui hífens de lista por bullets padrão para consistência
    .replace(/^[-+]\s/gm, '• ')
    // Remove crases de blocos de código
    .replace(/`/g, '')
    // Remove espaços em branco excessivos e linhas vazias desnecessárias
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n');
}

export async function getSafetyInsight(routeName: string, location: string) {
  try {
    // Create a new instance right before the call as per best practices for API key freshness
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Forneça 3 dicas rápidas de segurança específicas para corredores no local "${routeName}" em "${location}". O tom deve ser encorajador mas cauteloso. Responda apenas com o texto das dicas, sem usar formatação markdown como negrito ou hashtags. Responda em Português do Brasil de forma sucinta.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    const rawText = response.text || "";
    return cleanAIRapport(rawText);
  } catch (error) {
    console.error("Gemini Error:", error);
    return "• Mantenha-se sempre em áreas iluminadas.\n• Informe alguém sobre seu trajeto.\n• Evite o uso de fones de ouvido em volume alto.";
  }
}
