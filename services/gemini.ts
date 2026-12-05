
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
    // A chamada ao Gemini roda em api/safety-insight.ts (server-side).
    const res = await fetch('/api/safety-insight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ routeName, location }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { text: rawText } = await res.json();
    return cleanAIRapport(rawText);
  } catch (error) {
    console.error("Gemini Error:", error);
    return "• Mantenha-se sempre em áreas iluminadas.\n• Informe alguém sobre seu trajeto.\n• Evite o uso de fones de ouvido em volume alto.";
  }
}
