import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { Plus, Film, Hash, Clock, Palette, TrendingUp, Sparkles, Edit, Trash2 } from 'lucide-react';  
import { viralThemes, getRandomViral } from '../utils/viralThemes';  
import { loadCustomThemes, saveCustomThemes } from '../utils/customThemes';  

const InputForm = ({ onGenerate, customThemes, onUpdateCustom }) => {  
  const [videoType, setVideoType] = useState('tutorial');  
  const [theme, setTheme] = useState('');  
  const [duration, setDuration] = useState('5-10');  
  const [style, setStyle] = useState('divertido');  
  const [useViral, setUseViral] = useState(false);  
  const [selectedViral, setSelectedViral] = useState(null);  
  const [selectedCustom, setSelectedCustom] = useState(null);  
  const [newCustomTheme, setNewCustomTheme] = useState('');  
  const [editingIndex, setEditingIndex] = useState(-1);  

  const handleCustomAdd = () => {  
    if (newCustomTheme.trim()) {  
      const themeObj = {  
        id: Date.now().toString(),  
        name: newCustomTheme.trim(),  
        category: 'Personalizado',  
        hotness: '⭐'  
      };  
      const updated = [...customThemes, themeObj];  
      onUpdateCustom(updated);  
      setNewCustomTheme('');  
      setSelectedCustom(themeObj);  
      setTheme(themeObj.name);  
    }  
  };  

  const handleCustomDelete = (id) => {  
    const updated = customThemes.filter(t => t.id !== id);  
    onUpdateCustom(updated);  
    if (selectedCustom && selectedCustom.id === id) {  
      setSelectedCustom(null);  
      setTheme('');  
    }  
  };  

  const handleCustomEdit = (index) => {  
    setEditingIndex(index);  
    setNewCustomTheme(customThemes[index].name);  
  };  

  const handleCustomSaveEdit = (index) => {  
    if (newCustomTheme.trim()) {  
      const updated = [...customThemes];  
      updated[index] = { ...updated[index], name: newCustomTheme.trim() };  
      onUpdateCustom(updated);  
      setEditingIndex(-1);  
      setNewCustomTheme('');  
      if (selectedCustom && updated[index].id === selectedCustom.id) {  
        setTheme(newCustomTheme.trim());  
      }  
    }  
  };  

  const handleViralToggle = () => {  
    setUseViral(!useViral);  
    if (!useViral) {  
      const randomTheme = getRandomViral();  
      setSelectedViral(randomTheme);  
      const customPart = selectedCustom ? ` ${selectedCustom.name}` : '';  
      setTheme(`${theme} inspirado en ${randomTheme.name}${customPart}`.trim() || randomTheme.name);  
    } else {  
      setSelectedViral(null);  
    }  
  };  

  const handleCustomSelect = (themeObj) => {  
    setSelectedCustom(themeObj);  
    setTheme(themeObj.name);  
  };  

  const handleSubmit = (e) => {  
    e.preventDefault();  
    if (theme.trim()) {  
      onGenerate({ videoType, theme: theme.trim(), duration, style, viral: useViral ? selectedViral : null, custom: selectedCustom });  
    }  
  };  

  const videoTypes = [  
    { value: 'tutorial', label: 'Tutorial' },  
    { value: 'vlog', label: 'Vlog' },  
    { value: 'review', label: 'Reseña' },  
    { value: 'challenge', label: 'Challenge' }  
  ];  

  const durations = ['5-10', '10-15', '15-20', 'más de 20'];  
  const styles = ['divertido', 'serio', 'inspirador', 'relajado'];  

  return (  
    <motion.form  
      onSubmit={handleSubmit}  
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 space-y-6 shadow-xl"  
      initial={{ opacity: 0, y: 20 }}  
      animate={{ opacity: 1, y: 0 }}  
      transition={{ duration: 0.5, delay: 0.2 }}  
    >  
      <div className="flex items-center gap-3 mb-4">  
        <Film className="w-5 h-5 text-purple-600" />  
        <h2 className="text-xl font-bold text-gray-800">Configura tu idea</h2>  
      </div>  

      <div className="grid md:grid-cols-2 gap-4">  
        <div>  
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">  
            <Hash className="w-4 h-4" /> Tipo de video  
          </label>  
          <select  
            value={videoType}  
            onChange={(e) => setVideoType(e.target.value)}  
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"  
          >  
            {videoTypes.map((type) => (  
              <option key={type.value} value={type.value}>{type.label}</option>  
            ))}  
          </select>  
        </div>  

        <div>  
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">  
            <Plus className="w-4 h-4" /> Tema o idea principal  
          </label>  
          <input  
            type="text"  
            value={theme}  
            onChange={(e) => setTheme(e.target.value)}  
            placeholder={selectedCustom ? 'Usando tu tema custom...' : (useViral ? selectedViral?.name : "Ej: 'cocina vegana rápida'")}  
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"  
            required  
          />  
        </div>  

        <div>  
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">  
            <Clock className="w-4 h-4" /> Duración aprox.  
          </label>  
          <select  
            value={duration}  
            onChange={(e) => setDuration(e.target.value)}  
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"  
          >  
            {durations.map((d) => (  
              <option key={d} value={d}>{d} minutos</option>  
            ))}  
          </select>  
        </div>  

        <div>  
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">  
            <Palette className="w-4 h-4" /> Estilo del video  
          </label>  
          <select  
            value={style}  
            onChange={(e) => setStyle(e.target.value)}  
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"  
          >  
            {styles.map((s) => (  
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>  
            ))}  
          </select>  
        </div>  
      </div>  

      {/* Sección Viral */}  
      <motion.div  
        className="border border-purple-200 rounded-2xl p-4 bg-purple-50"  
        initial={false}  
        animate={{ backgroundColor: useViral ? '#fef7ff' : '#f9fafb' }}  
        transition={{ duration: 0.3 }}  
      >  
        <div className="flex items-center justify-between mb-3">  
          <div className="flex items-center gap-2">  
            <TrendingUp className={`w-5 h-5 ${useViral ? 'text-purple-600' : 'text-gray-500'}`} />  
            <span className="font-medium text-gray-800">¡Añade un tema viral para más views!</span>  
          </div>  
          <motion.button  
            type="button"  
            onClick={handleViralToggle}  
            className={`px-4 py-2 rounded-xl font-medium transition-all ${useViral ? 'bg-purple-600 text-white' : 'bg-white text-purple-600 border border-purple-300 hover:bg-purple-50'}`}  
            whileHover={{ scale: 1.05 }}  
            whileTap={{ scale: 0.95 }}  
          >  
            {useViral ? 'Quitar viral' : 'Añadir viral 🔥'}  
          </motion.button>  
        </div>  
        {useViral && selectedViral && (  
          <div className="flex items-center gap-2 text-sm text-purple-700 bg-white/50 rounded-xl p-3">  
            <Sparkles className="w-4 h-4" />  
            Tema viral seleccionado: {selectedViral.name} ({selectedViral.category}) {selectedViral.hotness}  
          </div>  
        )}  
      </motion.div>  

      {/* Sección Temas Personalizados */}  
      <motion.div  
        className="border border-indigo-200 rounded-2xl p-4 bg-indigo-50"  
      >  
        <div className="flex items-center justify-between mb-3">  
          <div className="flex items-center gap-2">  
            <Edit className="w-5 h-5 text-indigo-600" />  
            <span className="font-medium text-gray-800">Tus temas personalizados</span>  
          </div>  
          <div className="flex items-center gap-2">  
            <input  
              type="text"  
              value={newCustomTheme}  
              onChange={(e) => setNewCustomTheme(e.target.value)}  
              placeholder="Nueva idea loca..."  
              className="px-3 py-2 border border-indigo-300 rounded-lg text-sm w-40 focus:outline-none"  
            />  
            <motion.button  
              type="button"  
              onClick={editingIndex >= 0 ? () => handleCustomSaveEdit(editingIndex) : handleCustomAdd}  
              className="px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"  
              whileHover={{ scale: 1.05 }}  
            >  
              {editingIndex >= 0 ? 'Guardar' : 'Agregar'}  
            </motion.button>  
            {editingIndex >= 0 && (  
              <motion.button  
                onClick={() => { setEditingIndex(-1); setNewCustomTheme(''); }}  
                className="px-3 py-2 bg-gray-500 text-white rounded-lg text-sm hover:bg-gray-600"  
                whileHover={{ scale: 1.05 }}  
              >  
                Cancelar  
              </motion.button>  
            )}  
          </div>  
        </div>  

        {customThemes.length > 0 ? (  
          <div className="space-y-2 max-h-32 overflow-y-auto">  
            {customThemes.map((custom, index) => (  
              <motion.div  
                key={custom.id}  
                className={`flex items-center justify-between p-2 bg-white rounded-lg border ${selectedCustom?.id === custom.id ? 'border-indigo-400 bg-indigo-100' : 'border-gray-200'}`}  
                whileHover={{ scale: 1.02 }}  
              >  
                <div className="flex items-center gap-2 flex-1">  
                  <span className="text-sm font-medium text-indigo-700">{custom.name}</span>  
                  <span className="text-xs text-gray-500">({custom.category}) {custom.hotness}</span>  
                </div>  
                <div className="flex gap-1">  
                  <button  
                    type="button"  
                    onClick={() => handleCustomSelect(custom)}  
                    className="p-1 text-indigo-600 hover:text-indigo-800"  
                  >  
                    <Plus className="w-4 h-4" />  
                  </button>  
                  {editingIndex === index ? (  
                    <span>Editando...</span>  
                  ) : (  
                    <>  
                      <button  
                        type="button"  
                        onClick={() => handleCustomEdit(index)}  
                        className="p-1 text-blue-600 hover:text-blue-800"  
                      >  
                        <Edit className="w-4 h-4" />  
                      </button>  
                      <button  
                        type="button"  
                        onClick={() => handleCustomDelete(custom.id)}  
                        className="p-1 text-red-600 hover:text-red-800"  
                      >  
                        <Trash2 className="w-4 h-4" />  
                      </button>  
                    </>  
                  )}  
                </div>  
              </motion.div>  
            ))}  
          </div>  
        ) : (  
          <p className="text-sm text-gray-600 text-center py-4">¡No hay temas custom aún! Agrega uno para empezar tu colección secreta.</p>  
        )}  
      </motion.div>  

      <motion.button  
        type="submit"  
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl"  
        whileHover={{ scale: 1.02 }}  
        whileTap={{ scale: 0.98 }}  
      >  
        <Sparkles className="w-5 h-5 inline mr-2" />  
        ¡Genera mi prompt genial!  
      </motion.button>  
    </motion.form>  
  );  
};  

export default InputForm;