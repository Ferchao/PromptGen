export const loadPromptHistory = () => {  
  try {  
    const saved = localStorage.getItem('promptHistory');  
    return saved ? JSON.parse(saved) : [];  
  } catch (error) {  
    return [];  
  }  
};  

export const savePromptHistory = (history) => {  
  try {  
    localStorage.setItem('promptHistory', JSON.stringify(history));  
  } catch (error) {  
    console.warn('No pude guardar tu historial, qué fastidio.');  
  }  
};  

export const addToHistory = (history, newPromptData) => {  
  const updated = [newPromptData, ...history];  
  // Mantener solo los últimos 50 para no sobrecargar  
  return updated.slice(0, 50);  
};