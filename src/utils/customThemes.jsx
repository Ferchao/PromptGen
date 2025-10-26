export const loadCustomThemes = () => {  
  try {  
    const saved = localStorage.getItem('customThemes');  
    return saved ? JSON.parse(saved) : [];  
  } catch (error) {  
    return [];  
  }  
};  

export const saveCustomThemes = (themes) => {  
  try {  
    localStorage.setItem('customThemes', JSON.stringify(themes));  
  } catch (error) {  
    console.warn('No pude guardar tus temas custom, qué drama.');  
  }  
};