import React, { useState, useEffect } from 'react';  
import { motion } from 'framer-motion';  
import Header from './components/Header';  
import InputForm from './components/InputForm';  
import PromptDisplay from './components/PromptDisplay';  
import PromptHistory from './components/PromptHistory';  
import { generatePrompt } from './utils/promptGenerator';  
import { loadCustomThemes } from './utils/customThemes';  
import { loadPromptHistory, savePromptHistory, addToHistory } from './utils/promptHistory';  

const App = () => {  
  const [prompt, setPrompt] = useState('');  
  const [copied, setCopied] = useState(false);  
  const [customThemes, setCustomThemes] = useState([]);  
  const [history, setHistory] = useState([]);  
  const [showHistory, setShowHistory] = useState(false);  

  useEffect(() => {  
    const loadedCustom = loadCustomThemes();  
    setCustomThemes(loadedCustom);  

    const loadedHistory = loadPromptHistory();  
    setHistory(loadedHistory);  
  }, []);  

  const handleGenerate = (data) => {  
    const newPrompt = generatePrompt(data.videoType, data.theme, data.duration, data.style, data.viral, data.custom);  
    setPrompt(newPrompt);  
    setCopied(false);  

    const promptData = {  
      id: Date.now().toString(),  
      prompt: newPrompt,  
      videoType: data.videoType,  
      theme: data.theme,  
      date: new Date().toISOString()  
    };  

    const updatedHistory = addToHistory(history, promptData);  
    setHistory(updatedHistory);  
    savePromptHistory(updatedHistory);  
  };  

  const handleCopy = (copiedPrompt = prompt) => {  
    navigator.clipboard.writeText(copiedPrompt);  
    setCopied(true);  
    setTimeout(() => setCopied(false), 2000);  
    setShowHistory(false);  
  };  

  const handleDeleteHistory = (id) => {  
    const updatedHistory = history.filter(item => item.id !== id);  
    setHistory(updatedHistory);  
    savePromptHistory(updatedHistory);  
  };  

  const handleOpenHistory = () => {  
    setShowHistory(true);  
  };  

  const handleCloseHistory = () => {  
    setShowHistory(false);  
  };  

  const handleUpdateCustom = (updatedThemes) => {  
    setCustomThemes(updatedThemes);  
  };  

  return (  
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 py-8">  
      <div className="container mx-auto px-4 max-w-4xl">  
        <motion.div  
          initial={{ opacity: 0 }}  
          animate={{ opacity: 1 }}  
          transition={{ duration: 0.8 }}  
        >  
          <Header onOpenHistory={handleOpenHistory} />  
          <InputForm  
            onGenerate={handleGenerate}  
            customThemes={customThemes}  
            onUpdateCustom={handleUpdateCustom}  
          />  
          <PromptDisplay prompt={prompt} onCopy={handleCopy} />  
          {copied && (  
            <motion.div  
              className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl text-center"  
              initial={{ opacity: 0, y: -10 }}  
              animate={{ opacity: 1, y: 0 }}  
              exit={{ opacity: 0, y: -10 }}  
            >  
              ¡Copiado! Listo para pegar en tu guion.  
            </motion.div>  
          )}  
        </motion.div>  
      </div>  
      <PromptHistory  
        history={history}  
        onCopy={handleCopy}  
        onDelete={handleDeleteHistory}  
        isOpen={showHistory}  
        onClose={handleCloseHistory}  
      />  
    </div>  
  );  
}; 
export default App;