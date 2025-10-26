export const generatePrompt = (videoType, theme, duration, style, viral = null, custom = null) => {  
  let baseTheme = theme;  
  if (viral) {  
    const viralPart = ` con toque viral de ${viral.name}`;  
    baseTheme = baseTheme.includes('inspirado') ? baseTheme + viralPart : baseTheme + viralPart;  
    baseTheme += `. Aprovecha la tendencia ${viral.category} para maximizar engagement.`;  
  }  
  if (custom) {  
    const customPart = custom ? ` incorporando tu toque personal de ${custom.name}` : '';  
    baseTheme = baseTheme + customPart;  
  }  

  const typeTemplates = {  
    tutorial: `Crea un tutorial paso a paso sobre ${baseTheme}. Explica como si fueras un amigo paciente, con tips prácticos y ejemplos reales. Incluye hooks virales si aplica para captar atención rápida. Duración aproximada: ${duration} minutos. Estilo: ${style}.`,  
    vlog: `Escribe un guion para un vlog diario sobre ${baseTheme}. Hazlo conversacional y auténtico, con anécdotas personales y llamadas a acción para los viewers. Integra elementos trendy y personalizados para viralidad. Duración: ${duration} minutos. Estilo: ${style}.`,  
    review: `Redacta una reseña honesta de ${baseTheme}. Cubre pros, contras, comparaciones y por qué vale la pena (o no). Usa ángulos virales y toques únicos para hacerlo shareable. Mantén un tono entusiasta pero realista. Duración: ${duration} minutos. Estilo: ${style}.`,  
    challenge: `Diseña un challenge divertido basado en ${baseTheme}. Incluye reglas claras, variaciones fáciles y cómo invitar a la audiencia a unirse. Hazlo supercontagioso con la vibe viral y personal. Duración: ${duration} minutos. Estilo: ${style}.`  
  };  

  const selectedTemplate = typeTemplates[videoType] || typeTemplates.tutorial;  
  return selectedTemplate;  
};