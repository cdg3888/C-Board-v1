import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clipboard, Smile, Settings, Delete, CornerDownLeft, ArrowBigUp } from 'lucide-react';

const CBoardPreview = () => {
  const [theme, setTheme] = useState('minimal');
  const [shape, setShape] = useState('rounded');
  const [isShifted, setIsShifted] = useState(false);

  const themes = {
    minimal: { bg: 'bg-[#1A1A1A]', bar: 'bg-[#262626]', key: 'bg-[#333333]', text: 'text-white', accent: 'text-blue-400' },
    neon: { bg: 'bg-black', bar: 'bg-[#0A0A0A]', key: 'bg-[#111111] border border-cyan-500/30', text: 'text-cyan-400', accent: 'text-pink-500' },
    pastel: { bg: 'bg-[#FDFCF0]', bar: 'bg-[#F5F3E7]', key: 'bg-white border border-[#E5E1D1]', text: 'text-[#5C5A4F]', accent: 'text-[#A8A594]' },
    vibrant: { bg: 'bg-[#121212]', bar: 'bg-[#1E1E1E]', key: 'bg-[#2C2C2C]', text: 'text-white', accent: 'text-purple-500' },
    oled: { bg: 'bg-black', bar: 'bg-black', key: 'bg-[#121212] border border-white/10', text: 'text-white', accent: 'text-white' },
    forest: { bg: 'bg-[#1B2620]', bar: 'bg-[#24332B]', key: 'bg-[#2D4036]', text: 'text-[#A8C69F]', accent: 'text-[#6B8E23]' },
    ocean: { bg: 'bg-[#0F172A]', bar: 'bg-[#1E293B]', key: 'bg-[#334155]', text: 'text-[#38BDF8]', accent: 'text-[#0EA5E9]' },
    retro: { bg: 'bg-[#C0C0C0]', bar: 'bg-[#808080]', key: 'bg-[#C0C0C0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black', text: 'text-black', accent: 'text-blue-800' }
  };

  const shapes = {
    rounded: 'rounded-lg',
    capsule: 'rounded-full',
    hexagonal: 'rounded-sm rotate-3' // Approximation
  };

  const currentTheme = themes[theme as keyof typeof themes] || themes.minimal;
  const currentShape = shapes[shape as keyof typeof shapes];

  const rows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'del'],
    ['?123', ',', 'space', '.', 'enter']
  ];

  return (
    <div className={`min-h-screen ${currentTheme.bg} flex flex-col items-center justify-center p-4 font-sans transition-colors duration-500`}>
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className={`text-4xl font-bold ${currentTheme.text}`}>C-Board</h1>
          <p className={`${currentTheme.accent} opacity-80`}>Android Keyboard Simulation</p>
        </div>

        {/* About Section Simulation */}
        <div className={`${currentTheme.bar} p-6 rounded-3xl shadow-xl border border-white/5 space-y-4`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${currentTheme.accent} bg-opacity-20 flex items-center justify-center font-bold text-xl`}>C</div>
            <div>
              <h2 className={`font-bold ${currentTheme.text}`}>CDG Apps</h2>
              <p className={`text-xs ${currentTheme.accent}`}>Instagram: dav_crisg</p>
            </div>
          </div>
          <p className={`text-sm ${currentTheme.text} opacity-70 leading-relaxed`}>
            Sin anuncios, sin telemetría ni analytics. Servicios de Google excluidos.
          </p>
        </div>

        {/* Controls */}
        <div className={`${currentTheme.bar} p-4 rounded-2xl flex flex-wrap gap-4 justify-center shadow-xl`}>
          <div className="flex flex-col gap-1">
            <span className={`text-[10px] uppercase tracking-wider ${currentTheme.accent} font-bold`}>Theme</span>
            <div className="flex gap-2">
              {Object.keys(themes).map(t => (
                <button 
                  key={t} 
                  onClick={() => setTheme(t)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${theme === t ? 'scale-125 border-white' : 'border-transparent'} ${themes[t as keyof typeof themes].bg}`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className={`text-[10px] uppercase tracking-wider ${currentTheme.accent} font-bold`}>Shape</span>
            <div className="flex gap-2">
              {Object.keys(shapes).map(s => (
                <button 
                  key={s} 
                  onClick={() => setShape(s)}
                  className={`px-3 py-1 text-[10px] rounded border transition-all ${shape === s ? 'bg-white text-black' : `${currentTheme.text} border-current opacity-50`}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Keyboard Simulation */}
        <div className={`${currentTheme.bg} rounded-3xl overflow-hidden shadow-2xl border border-white/5`}>
          {/* Suggestion Bar */}
          <div className={`${currentTheme.bar} h-12 flex items-center px-4 gap-4 border-b border-white/5`}>
            <Clipboard size={18} className={currentTheme.accent} />
            <Smile size={18} className={currentTheme.accent} />
            <div className="h-4 w-[1px] bg-white/10" />
            <div className="flex-1 flex justify-center gap-6 overflow-hidden">
              <span className={`${currentTheme.text} text-sm opacity-90`}>C-Board</span>
              <span className={`${currentTheme.text} text-sm opacity-50`}>Keyboard</span>
              <span className={`${currentTheme.text} text-sm opacity-50`}>Android</span>
            </div>
            <Settings size={18} className={currentTheme.accent} />
          </div>

          {/* Keys */}
          <div className="p-2 space-y-2">
            {rows.map((row, i) => (
              <div key={i} className="flex justify-center gap-1.5">
                {row.map((key) => {
                  let width = 'flex-1';
                  let content: React.ReactNode = isShifted ? key.toUpperCase() : key;
                  let icon = null;

                  if (key === 'shift') {
                    width = 'w-12';
                    icon = <ArrowBigUp size={16} className={isShifted ? 'fill-current' : ''} />;
                    content = null;
                  } else if (key === 'del') {
                    width = 'w-12';
                    icon = <Delete size={16} />;
                    content = null;
                  } else if (key === 'space') {
                    width = 'w-40';
                    content = '';
                  } else if (key === 'enter') {
                    width = 'w-20';
                    icon = <CornerDownLeft size={16} />;
                    content = null;
                  } else if (key === '?123') {
                    width = 'w-12';
                    content = '?123';
                  }

                  return (
                    <motion.button
                      key={key}
                      whileTap={{ scale: 0.9, backgroundColor: 'rgba(255,255,255,0.2)' }}
                      onClick={() => key === 'shift' && setIsShifted(!isShifted)}
                      className={`
                        ${width} h-12 ${currentTheme.key} ${currentShape}
                        flex items-center justify-center
                        ${currentTheme.text} text-lg font-medium
                        shadow-sm transition-all duration-200
                      `}
                    >
                      {icon || content}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className={`text-center ${currentTheme.text} opacity-30 text-xs`}>
          Design Preview • Full Android Source Generated
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return <CBoardPreview />;
}

