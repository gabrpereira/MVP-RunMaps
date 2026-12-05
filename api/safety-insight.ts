import { GoogleGenAI } from "@google/genai";

// Função serverless da Vercel: a GEMINI_API_KEY fica só no servidor. O prompt é montado aqui para o endpoint não virar proxy aberto do Gemini.
export async function POST(request: Request) {
  const { routeName, location } = await request.json().catch(() => ({}));
  if (typeof routeName !== "string" || typeof location !== "string" || !routeName.trim() || routeName.length > 200 || location.length > 200) {
    return Response.json({ error: "routeName e location são obrigatórios (até 200 caracteres)" }, { status: 400 });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return Response.json({ error: "GEMINI_API_KEY não configurada no servidor" }, { status: 500 });

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Forneça 3 dicas rápidas de segurança específicas para corredores no local "${routeName}" em "${location}". O tom deve ser encorajador mas cauteloso. Responda apenas com o texto das dicas, sem usar formatação markdown como negrito ou hashtags. Responda em Português do Brasil de forma sucinta.`,
    config: {
      temperature: 0.7,
      topP: 0.9,
    }
  });
  return Response.json({ text: response.text || "" });
}
