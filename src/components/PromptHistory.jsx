import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { Clock, Copy, Trash2, X } from 'lucide-react';  

const PromptHistory = ({ history, onCopy, onDelete, isOpen, onClose }) => {  
  const [searchTerm, setSearchTerm] = useState('');  

  const filteredHistory = history.filter((item) =>  
    item.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||  
    item.theme.toLowerCase().includes(searchTerm.toLowerCase())  
  );  

  if (!isOpen) return null;  

  return (  
    <motion.div  
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"  
      initial={{ opacity: 0 }}  
      animate={{ opacity: 1 }}  
      exit={{ opacity: 0 }}  
    >  
      <motion.div  
        className="bg-white/95 backdrop-blur-xl rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl"  
        initial={{ scale: 0.9, y: 20 }}  
        animate={{ scale: 1, y: 0 }}  
        exit={{ scale: 0.9, y: 20 }}  
      >  
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">  
          <div className="flex items-center gap-3">  
            <Clock className="w-6 h-6 text-indigo-600" />  
            <h3 className="text-xl font-bold text-gray-800">Tu historial de prompts</h3>  
          </div>  
          <motion.button  
            onClick={onClose}  
            className="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100"  
            whileHover={{ scale: 1.1 }}  
            whileTap={{ scale: 0.9 }}  
          >  
            <X className="w-5 h-5" />  
          </motion.button>  
        </div>  

        <div className="p-4">  
          <input  
            type="text"  
            value={searchTerm}  
            onChange={(e) => setSearchTerm(e.target.value)}  
            placeholder="Busca en tu historial..."  
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"  
          />  
        </div>  

        <div className="max-h-96 overflow-y-auto p-4 space-y-3">  
          {filteredHistory.length > 0 ? (  
            filteredHistory.map((item, index) => (  
              <motion.div  
                key={item.id}  
                className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50"  
                whileHover={{ scale: 1.02 }}  
              >  
                <div className="flex items-start justify-between gap-4">  
                  <div className="flex-1 min-w-0">  
                    <div className="flex items-center gap-2 mb-2">  
                      <span className="text-sm font-semibold text-indigo-700">{item.videoType}</span>  
                      <span className="text-xs text-gray-500">· {new Date(item.date).toLocaleDateString()}</span>  
                    </div>  
                    <p className="text-sm text-gray-800 line-clamp-2 mb-2">{item.prompt}</p>  
                    <span className="text-xs text-gray-500 inline-block">Tema: {item.theme}</span>  
                  </div>  
                  <div className="flex gap-2 flex-shrink-0">  
                    <motion.button  
                      onClick={() => onCopy(item.prompt)}  
                      className="p-2 text-blue-600 hover:text-blue-800 rounded-lg hover:bg-blue-50"  
                      whileHover={{ scale: 1.1 }}  
                      whileTap={{ scale: 0.9 }}  
                    >  
                      <Copy className="w-4 h-4" />  
                    </motion.button>  
                    <motion.button  
                      onClick={() => onDelete(item.id)}  
                      className="p-2 text-red-600 hover:text-red-800 rounded-lg hover:bg-red-50"  
                      whileHover={{ scale: 1.1 }}  
                      whileTap={{ scale: 0.9 }}  
                    >  
                      <Trash2 className="w-4 h-4" />  
                    </motion.button>  
                  </div>  
                </div>  
              </motion.div>  
            ))  
          ) : (  
            <div className="text-center py-8 text-gray-500">  
              <Clock className="w-12 h-12 mx-auto mb-4 text-gray-300" />  
              <p>No hay prompts en el historial aún. ¡Genera uno para empezar!</p>  
            </div>  
          )}  
        </div>  
      </motion.div>  
    </motion.div>  
  );  
};  

export default PromptHistory;