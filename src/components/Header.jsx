import React from 'react';  
import { motion } from 'framer-motion';  
import { Play, Sparkles, History } from 'lucide-react';  

const Header = ({ onOpenHistory }) => {  
  return (  
    <motion.div   
      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-3xl p-8 mb-8 shadow-2xl relative"  
      initial={{ opacity: 0, y: -30 }}  
      animate={{ opacity: 1, y: 0 }}  
      transition={{ duration: 0.6 }}  
    >  
      <motion.button  
        onClick={onOpenHistory}  
        className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all"  
        whileHover={{ scale: 1.1 }}  
        whileTap={{ scale: 0.9 }}  
      >  
        <History className="w-5 h-5" />  
      </motion.button>  
      <div className="flex flex-col items-center gap-4">  
        <motion.div  
          className="p-4 bg-white/20 rounded-full"  
          whileHover={{ scale: 1.1 }}  
          whileTap={{ scale: 0.95 }}  
        >  
          <Sparkles className="w-8 h-8" />  
        </motion.div>  
        <div className="text-center">  
          <h1 className="text-4xl font-bold mb-2">PromptGen</h1>  
          <p className="text-lg opacity-90">Tu genio personal para ideas de videos que enganchan</p>  
        </div>  
        <motion.div  
          className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full"  
          initial={{ scale: 0 }}  
          animate={{ scale: 1 }}  
          transition={{ delay: 0.3 }}  
        >  
          <Play className="w-5 h-5" />  
          <span>Genera tu prompt ahora</span>  
        </motion.div>  
      </div>  
    </motion.div>  
  );  
};  

export default Header;