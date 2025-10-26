import React from 'react';  
import { motion } from 'framer-motion';  
import { Copy, Sparkles, Film, Download } from 'lucide-react';  

const PromptDisplay = ({ prompt, onCopy }) => {  
  if (!prompt) {  
    return (  
      <motion.div  
        className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 text-center shadow-xl"  
        initial={{ opacity: 0, y: 20 }}  
        animate={{ opacity: 1, y: 0 }}  
        transition={{ duration: 0.5, delay: 0.4 }}  
      >  
        <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />  
        <h3 className="text-2xl font-bold text-gray-800 mb-2">¡Listo para crear magia!</h3>  
        <p className="text-gray-600">Configura tu idea arriba y genera un prompt épico para tus videos virales.</p>  
      </motion.div>  
    );  
  }  

  return (  
    <motion.div  
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl"  
      initial={{ opacity: 0, y: 20 }}  
      animate={{ opacity: 1, y: 0 }}  
      transition={{ duration: 0.5, delay: 0.3 }}  
    >  
      <div className="flex items-center gap-3 mb-4">  
        <Film className="w-5 h-5 text-purple-600" />  
        <h2 className="text-xl font-bold text-gray-800">Tu prompt generado</h2>  
      </div>  
      <div className="relative mb-6">  
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-6">  
          <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{prompt}</p>  
        </div>  
        <motion.div  
          className="absolute -top-3 -right-3 bg-purple-600 text-white p-2 rounded-full"  
          whileHover={{ scale: 1.1 }}  
        >  
          <Sparkles className="w-4 h-4" />  
        </motion.div>  
      </div>  
      <div className="flex gap-3">  
        <motion.button  
          onClick={onCopy}  
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"  
          whileHover={{ scale: 1.02 }}  
          whileTap={{ scale: 0.98 }}  
        >  
          <Copy className="w-5 h-5" />  
          Copiar al portapapeles  
        </motion.button>  
        <motion.button  
          className="bg-green-500 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl flex items-center justify-center gap-2"  
          whileHover={{ scale: 1.02 }}  
          whileTap={{ scale: 0.98 }}  
          onClick={() => {  
            const blob = new Blob([prompt], { type: 'text/plain' });  
            const url = URL.createObjectURL(blob);  
            const a = document.createElement('a');  
            a.href = url;  
            a.download = 'mi-prompt-viral.txt';  
            a.click();  
            URL.revokeObjectURL(url);  
          }}  
        >  
          <Download className="w-5 h-5" />  
          Descargar  
        </motion.button>  
      </div>  
    </motion.div>  
  );  
};  

export default PromptDisplay;