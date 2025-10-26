export const viralThemes = [  
  { id: '1', name: 'Desafíos de baile locos', category: 'Entretenimiento', hotness: '🔥🔥🔥' },  
  { id: '2', name: 'Recetas hackeadas en 60 seg', category: 'Cocina', hotness: '🔥🔥' },  
  { id: '3', name: 'Transformaciones de maquillaje épicas', category: 'Belleza', hotness: '🔥🔥🔥' },  
  { id: '4', name: 'Reviews de gadgets raros', category: 'Tech', hotness: '🔥' },  
  { id: '5', name: 'Historias de terror cotidianas', category: 'Narrativa', hotness: '🔥🔥' },  
  { id: '6', name: 'Fitness rápido en casa', category: 'Salud', hotness: '🔥🔥🔥' },  
  { id: '7', name: 'Memes explicados en vivo', category: 'Humor', hotness: '🔥' }  
];  

export const getRandomViral = () => {  
  const randomIndex = Math.floor(Math.random() * viralThemes.length);  
  return viralThemes[randomIndex];  
};