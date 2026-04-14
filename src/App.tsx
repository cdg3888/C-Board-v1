import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clipboard, Smile, Settings, Delete, CornerDownLeft, ArrowBigUp } from 'lucide-react';

const CBoardPreview = () => {
  const [theme, setTheme] = useState('minimal');
  const [shape, setShape] = useState('rounded');
  const [isShifted, setIsShifted] = useState(false);
  const [view, setView] = useState('keyboard'); // 'keyboard' or 'emoji'
  const [isFloating, setIsFloating] = useState(false);
  const [bgImage, setBgImage] = useState<string | null>(null);

  const emojis = [
    // Faces & Emotions
    '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃',
    // Hands & Body
    '👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✍️', '💅', '🤳', '💪', '🦾', '🦵', '🦿', '🦶', '👂', '🦻', '👃', '🧠', '🦷', '🦴', '👀', '👁️', '👅', '👄',
    // People
    '👶', '🧒', '👦', '👧', '🧑', '👱', '👨', '🧔', '👩', '🧓', '👴', '👵', '👨‍⚕️', '👩‍⚕️', '👨‍🎓', '👩‍🎓', '👨‍🏫', '👩‍🏫', '👨‍⚖️', '👩‍⚖️', '👨‍🌾', '👩‍🌾', '👨‍🍳', '👩‍🍳', '👨‍🔧', '👩‍🔧', '👨‍🏭', '👩‍🏭', '👨‍💼', '👩‍💼', '👨‍🔬', '👩‍🔬', '👨‍💻', '👩‍💻', '👨‍🎤', '👩‍🎤', '👨‍🎨', '👩‍🎨', '👨‍✈️', '👩‍✈️', '👨‍🚀', '👩‍🚀', '👨‍🚒', '👩‍🚒', '👮', '🕵️', '💂', '👷', '🤴', '👸', '👳', '👲', '🧕', '🤵', '👰', '🤰', '🤱', '👼', '🎅', '🤶', '🦸', '🦹', '🧙', '🧚', '🧛', '🧜', '🧝', '🧞', '🧟', '💆', '💇', '🚶', '🏃', '💃', '🕺', '🕴️', '👯', '🧖', '🧗',
    // Animals & Nature
    '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦢', '🦉', '🦚', '🦜', '🐸', '🐊', '🐢', '🦎', '🐍', '🐲', '🐉', '🦕', '🦖', '🐳', '🐋', '🐬', '🐟', '🐠', '🐡', '🦈', '🐙', '🐚', '🐌', '🦋', '🐛', '🐜', '🐝', '🐞', '🦗', '🕷️', '🕸️', '🦂', '🦟', '🦠', '💐', '🌸', '💮', '🏵️', '🌹', '🥀', '🌺', '🌻', '🌼', '🌷', '🌱', '🌲', '🌳', '🌴', '🌵', '🌾', '🌿', '☘️', '🍀', '🍁', '🍂', '🍃',
    // Food & Drink
    '🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🌽', '🥕', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔', '🍟', '🍕', '🥪', '🥙', '🧆', '🌮', '🌯', '🥗', '🥘', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🍯', '🥛', '☕', '🍵', '🧉', '🥤', '🧃', '🍺', '🍻', '🥂', '🍷', '🥃', '🍸', '🍹', '🍾', '🧊',
    // Activities & Sports
    '⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥅', '🏒', '🏑', '🏏', '⛳', '🏹', '🎣', '🤿', '🥊', '🥋', '⛸️', '🎿', '🛷', '🛹', '🛼', '🏋️', '🤼', '🤸', '⛹️', '🤺', '🤾', '🏌️', '🏇', '🧘', '🏄', '🏊', '🤽', '🚣', '🧗', '🚵', '🚴', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🏵️', '🎫', '🎟️', '🎭', '🎨', '🖼️', '🧵', '🧶', '🎼', '🎹', '🥁', '🎸', '🎻', '🎲', '♟️', '🎯', '🎳', '🎮', '🎰', '🧩',
    // Travel & Places
    '🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🚚', '🚛', '🚜', '🛵', '🚲', '🛴', '🛹', '🚏', '🛣️', '🛤️', '⛽', '🚨', '🚥', '🚦', '🛑', '🚧', '⚓', '⛵', '🛶', '🚤', '🛳️', '⛴️', '🚢', '✈️', '🛩️', '🛫', '🛬', '🪂', '💺', '🚁', '🚟', '🚠', '🚡', '🛰️', '🚀', '🛸', '🛎️', '🧳', '⌛', '⏳', '⌚', '⏰', '⏱️', '⏲️', '🕰️', '🌡️', '☀️', '🌝', '🌞', '⭐', '🌟', '🌠', '☁️', '⛅', '⛈️', '🌤️', '🌥️', '🌦️', '🌧️', '🌨️', '🌩️', '🌪️', '🌫️', '🌬️', '🌀', '🌈', '🌂', '☂️', '☔', '⛱️', '⚡', '❄️', '☃️', '⛄', '☄️', '🔥', '💧', '🌊',
    // Objects
    '👓', '🕶️', '🥽', '🥼', '🦺', '👔', '👕', '👖', '🧣', '🧤', '🧥', '🧦', '👗', '👘', '🥻', '🩱', '🩲', '🩳', '👙', '👚', '👛', '👜', '👝', '🛍️', '🎒', '👞', '👟', '🥾', '🥿', '👠', '👡', '🩰', 'boot', '👢', '👑', '👒', '🎩', '🎓', '🧢', '⛑️', '📿', '💄', '💍', '💎', '📢', '📣', '📯', '🔔', '🔕', '🎼', '🎵', '🎶', '🎙️', '🎚️', '🎛️', '🎤', '🎧', '📻', '🎷', '🎸', '🎹', '🎺', '🎻', '🪕', '🥁', '📱', '📲', '☎️', '📞', '📟', '📠', '🔋', '🔌', '💻', '🖥️', '🖨️', '⌨️', '🖱️', '🖲️', '💽', '💾', '💿', '📀', '🧮', '🎥', '🎞️', '📽️', '🎬', '📺', '📷', '📸', '📹', '📼', '🔍', '🔎', '🕯️', '💡', '🔦', '🏮', '🪔', '📔', '📕', '📖', '📗', '📘', '📙', '📚', '📓', '📒', '📃', '📜', '📄', '📰', '🗞️', '📑', '🔖', '🏷️', '💰', '💴', '💵', '💶', '💷', '💸', '💳', '🧾', '💹', '✉️', '📧', '📨', '📩', '📤', '📥', '📦', '📫', '📪', '📬', '📭', '📮', '🗳️', '✏️', '✒️', '🖋️', '🖊️', '🖌️', '🖍️', '📝', '💼', '📁', '📂', '🗂️', '📅', '📆', '🗒️', '🗓️', '📇', '📈', '📉', '📊', '📋', '📌', '📍', '📎', '🖇️', '📏', '📐', '✂️', '🗃️', '🗄️', '🗑️', '🔒', '🔓', '🔏', '🔐', '🔑', '🗝️', '🔨', '🪓', '⛏️', '⚒️', '🛠️', '🗡️', '⚔️', '🔫', '🏹', '🛡️', '🔧', '🔩', '⚙️', '🗜️', '⚖️', '🦯', '🔗', '⛓️', '🧰', '🧲', '⚗️', '🧪', '🧫', '🧬', '🔬', '🔭', '📡', '💉', '🩸', '💊', '🩹', '🩺', '🚪', '🛏️', '🛋️', '🪑', '🚽', '🚿', '🛁', '🪒', '🧴', '🧼', '🧹', '🧺', '🧻', '🧼', '🧯', '🛒', '🚬', '⚰️', '⚱️', '🗿',
    // Symbols
    '💘', '💝', '💖', '💗', '💓', '💞', '💕', '💟', '❣️', '💔', '❤️', '🧡', '💛', '💚', '💙', '💜', '🤎', '🖤', '🤍', '💯', '💢', '💥', '💫', '💦', '💨', '🕳️', '💣', '💬', '👁️‍🗨️', '🗨️', '🗯️', '💭', '💤', '♨️', '🛑', '🕛', '🕧', '🕐', '🕜', '🕑', '🕝', '🕒', '🕞', '🕓', '🕟', '🕔', '🕠', '🕕', '🕡', '🕖', '🕢', '🕗', '🕣', '🕘', '🕤', '🕙', '🕥', '🕚', '🕦', '🌀', '♠️', '♥️', '♦️', '♣️', '🃏', '🀄', '🎴', '🎭', '🎨', '🧵', '🧶', '🎼', '🎵', '🎶', '🎙️', '🎚️', '🎛️', '🎤', '🎧', '📻', '🎷', '🎸', '🎹', '🎺', '🎻', '🪕', '🥁', '📱', '📲', '☎️', '📞', '📟', '📠', '🔋', '🔌', '💻', '🖥️', '🖨️', '⌨️', '🖱️', '🖲️', '💽', '💾', '💿', '📀', '🧮', '🎥', '🎞️', '📽️', '🎬', '📺', '📷', '📸', '📹', '📼', '🔍', '🔎', '🕯️', '💡', '🔦', '🏮', '🪔', '📔', '📕', '📖', '📗', '📘', '📙', '📚', '📓', '📒', '📃', '📜', '📄', '📰', '🗞️', '📑', '🔖', '🏷️', '💰', '💴', '💵', '💶', '💷', '💸', '💳', '🧾', '💹', '✉️', '📧', '📨', '📩', '📤', '📥', '📦', '📫', '📪', '📬', '📭', '📮', '🗳️', '✏️', '✒️', '🖋️', '🖊️', '🖌️', '🖍️', '📝', '💼', '📁', '📂', '🗂️', '📅', '📆', '🗒️', '🗓️', '📇', '📈', '📉', '📊', '📋', '📌', '📍', '📎', '🖇️', '📏', '📐', '✂️', '🗃️', '🗄️', '🗑️', '🔒', '🔓', '🔏', '🔐', '🔑', '🗝️', '🔨', '🪓', '⛏️', '⚒️', '🛠️', '🗡️', '⚔️', '🔫', '🏹', '🛡️', '🔧', '🔩', '⚙️', '🗜️', '⚖️', '🦯', '🔗', '⛓️', '🧰', '🧲', '⚗️', '🧪', '🧫', '🧬', '🔬', '🔭', '📡', '💉', '🩸', '💊', '🩹', '🩺', '🚪', '🛏️', '🛋️', '🪑', '🚽', '🚿', '🛁', '🪒', '🧴', '🧼', '🧹', '🧺', '🧻', '🧼', '🧯', '🛒', '🚬', '⚰️', '⚱️', '🗿'
  ];

  const themes = {
    minimal: { bg: 'bg-[#1A1A1A]', bar: 'bg-[#262626]', key: 'bg-[#333333]', text: 'text-white', accent: 'text-blue-400' },
    futurist: { bg: 'bg-black', bar: 'bg-[#0d0f1a]', key: 'bg-[#1f2430]', text: 'text-[#67e8f9]', accent: 'text-[#f472b6]' },
    neon: { bg: 'bg-black', bar: 'bg-[#0A0A0A]', key: 'bg-[#111111] border border-cyan-500/30', text: 'text-cyan-400', accent: 'text-pink-500' },
    pastel: { bg: 'bg-[#FDFCF0]', bar: 'bg-[#F5F3E7]', key: 'bg-white border border-[#E5E1D1]', text: 'text-[#5C5A4F]', accent: 'text-[#A8A594]' },
    vibrant: { bg: 'bg-[#121212]', bar: 'bg-[#1E1E1E]', key: 'bg-[#2C2C2C]', text: 'text-white', accent: 'text-purple-500' },
    dark_oled: { bg: 'bg-black', bar: 'bg-black', key: 'bg-black border border-white/5', text: 'text-white', accent: 'text-white' },
    forest: { bg: 'bg-[#1B2620]', bar: 'bg-[#24332B]', key: 'bg-[#2D4036]', text: 'text-[#A8C69F]', accent: 'text-[#6B8E23]' },
    ocean: { bg: 'bg-[#0F172A]', bar: 'bg-[#1E293B]', key: 'bg-[#334155]', text: 'text-[#38BDF8]', accent: 'text-[#0EA5E9]' },
    retro: { bg: 'bg-[#A0A0A0]', bar: 'bg-[#707070]', key: 'bg-[#A0A0A0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black', text: 'text-black', accent: 'text-[#1e40af]' },
    wood: { bg: 'bg-[#5a3e36]', bar: 'bg-[#6f4e37]', key: 'bg-[#8b5e34]', text: 'text-[#d9c8b1]', accent: 'text-[#a07a5f]' },
    cyberpunk: { bg: 'bg-[#0D0221]', bar: 'bg-[#261447]', key: 'bg-[#2D1B4D] border-b-2 border-pink-500', text: 'text-[#FF0055]', accent: 'text-[#00F2FF]' },
    glass: { bg: 'bg-gradient-to-br from-indigo-500 to-purple-600', bar: 'bg-white/10 backdrop-blur-md', key: 'bg-white/20 backdrop-blur-lg border border-white/30', text: 'text-white', accent: 'text-white' },
    material_you: { bg: 'bg-[#F3E8FF]', bar: 'bg-[#E9D5FF]', key: 'bg-[#D8B4FE]', text: 'text-[#581C87]', accent: 'text-[#7E22CE]' },
    gold: { bg: 'bg-[#0F0F0F]', bar: 'bg-[#1A1A1A]', key: 'bg-[#262626] border border-[#D4AF37]/30', text: 'text-[#D4AF37]', accent: 'text-[#FFD700]' },
    matrix: { bg: 'bg-black', bar: 'bg-black', key: 'bg-black border border-[#00FF41]/20', text: 'text-[#00FF41]', accent: 'text-[#008F11]' },
    sakura: { bg: 'bg-[#FFF5F7]', bar: 'bg-[#FFE4E9]', key: 'bg-white border border-[#FFB7C5]', text: 'text-[#D23669]', accent: 'text-[#FF8DA1]' },
    coffee: { bg: 'bg-[#3E2723]', bar: 'bg-[#4E342E]', key: 'bg-[#5D4037]', text: 'text-[#D7CCC8]', accent: 'text-[#BCAAA4]' },
    midnight: { bg: 'bg-[#020617]', bar: 'bg-[#0F172A]', key: 'bg-[#1E293B]', text: 'text-[#94A3B8]', accent: 'text-[#38BDF8]' }
  };

  const shapes = {
    rounded: 'rounded-lg',
    capsule: 'rounded-full',
    hexagonal: 'rounded-sm rotate-3',
    sharp: 'rounded-none'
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
    <div className={`min-h-screen ${currentTheme.bg} flex flex-col items-center justify-center p-4 font-sans transition-all duration-700`}>
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-1">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`text-5xl font-black tracking-tighter ${currentTheme.text}`}
          >
            C-BOARD
          </motion.h1>
          <p className={`${currentTheme.accent} font-mono text-xs uppercase tracking-[0.3em]`}>Visual Identity System</p>
        </div>

        {/* About Section Simulation */}
        <motion.div 
          layout
          className={`${currentTheme.bar} p-5 rounded-[2rem] shadow-2xl border border-white/5 space-y-3`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl ${currentTheme.accent} bg-opacity-20 flex items-center justify-center font-black text-2xl shadow-inner`}>C</div>
            <div>
              <h2 className={`font-bold text-lg ${currentTheme.text}`}>CDG Apps</h2>
              <p className={`text-xs font-medium ${currentTheme.accent} opacity-80`}>@dav_crisg</p>
            </div>
          </div>
          <p className={`text-xs ${currentTheme.text} opacity-60 leading-relaxed font-medium`}>
            Privacy First: Sin anuncios, sin telemetría ni analytics. 
            <br/>Servicios de Google excluidos.
          </p>
        </motion.div>

        {/* Theme Grid */}
        <div className="grid grid-cols-6 gap-2 p-2">
          {Object.keys(themes).map(t => (
            <button 
              key={t} 
              onClick={() => setTheme(t)}
              title={t}
              className={`w-full aspect-square rounded-xl border-2 transition-all hover:scale-110 ${theme === t ? 'scale-110 border-white shadow-lg' : 'border-transparent opacity-60'} ${themes[t as keyof typeof themes].bg}`}
            />
          ))}
        </div>

        {/* Shape Selector */}
        <div className="flex justify-center gap-2">
          {Object.keys(shapes).map(s => (
            <button 
              key={s} 
              onClick={() => setShape(s)}
              className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all ${shape === s ? 'bg-white text-black border-white' : `${currentTheme.text} border-current opacity-30 hover:opacity-100`}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Options Selector */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setIsFloating(!isFloating)}
            className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all ${isFloating ? 'bg-blue-500 text-white border-blue-500' : `${currentTheme.text} border-current opacity-30 hover:opacity-100`}`}
          >
            PIP Mode {isFloating ? 'ON' : 'OFF'}
          </button>
          <button 
            onClick={() => setBgImage(bgImage ? null : 'https://picsum.photos/seed/keyboard/800/600')}
            className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all ${bgImage ? 'bg-purple-500 text-white border-purple-500' : `${currentTheme.text} border-current opacity-30 hover:opacity-100`}`}
          >
            Custom BG {bgImage ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Keyboard Simulation */}
        <motion.div 
          layout
          drag={isFloating}
          dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
          className={`
            ${bgImage ? '' : currentTheme.bg} 
            ${isFloating ? 'scale-90 shadow-2xl cursor-move' : 'w-full'}
            rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border border-white/10 relative
          `}
          style={bgImage ? { 
            backgroundImage: `url(${bgImage})`, 
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          } : {}}
        >
          {/* Overlay for readability when using bg image */}
          {bgImage && <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />}
          
          <div className="relative z-10">
            {/* Suggestion Bar */}
            <div className={`${bgImage ? 'bg-black/20' : currentTheme.bar} h-14 flex items-center px-6 gap-4 border-b border-white/5`}>
            <Clipboard size={20} className={currentTheme.accent} />
            <button onClick={() => setView(view === 'emoji' ? 'keyboard' : 'emoji')}>
              <Smile size={20} className={view === 'emoji' ? 'text-yellow-400' : currentTheme.accent} />
            </button>
            <div className="h-5 w-[1px] bg-white/10" />
            <div className="flex-1 flex justify-center gap-8 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span 
                  key={view === 'emoji' ? 'emojis' : theme}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  className={`${currentTheme.text} text-xs font-bold uppercase tracking-widest`}
                >
                  {view === 'emoji' ? 'Emojis' : theme}
                </motion.span>
              </AnimatePresence>
            </div>
            <Settings size={20} className={currentTheme.accent} />
          </div>

          {/* Keys or Emoji Panel */}
          <div className="p-3">
            {view === 'keyboard' ? (
              <div className="space-y-2.5">
                {rows.map((row, i) => (
                  <div key={i} className="flex justify-center gap-2">
                    {row.map((key) => {
                      let width = 'flex-1';
                      let content: React.ReactNode = isShifted ? key.toUpperCase() : key;
                      let icon = null;

                      if (key === 'shift') {
                        width = 'w-14';
                        icon = <ArrowBigUp size={20} className={isShifted ? 'fill-current' : ''} />;
                        content = null;
                      } else if (key === 'del') {
                        width = 'w-14';
                        icon = <Delete size={20} />;
                        content = null;
                      } else if (key === 'space') {
                        width = 'w-44';
                        content = '';
                      } else if (key === 'enter') {
                        width = 'w-24';
                        icon = <CornerDownLeft size={20} />;
                        content = null;
                      } else if (key === '?123') {
                        width = 'w-14';
                        content = '?123';
                      }

                      return (
                        <motion.button
                          key={key}
                          whileTap={{ scale: 0.92, y: 2 }}
                          onClick={() => key === 'shift' && setIsShifted(!isShifted)}
                          className={`
                            ${width} h-14 ${currentTheme.key} ${currentShape}
                            flex items-center justify-center
                            ${currentTheme.text} text-xl font-semibold
                            shadow-lg transition-all duration-300
                            hover:brightness-125
                          `}
                        >
                          {icon || content}
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-[230px] overflow-y-auto grid grid-cols-7 gap-2 p-2 custom-scrollbar"
              >
                {emojis.map((emoji, idx) => (
                  <motion.button
                    key={idx}
                    whileTap={{ scale: 0.8 }}
                    className="text-2xl h-10 flex items-center justify-center hover:bg-white/10 rounded-lg"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

        <div className={`text-center ${currentTheme.text} opacity-20 text-[10px] font-mono uppercase tracking-[0.5em]`}>
          C-Board Engine v1.0 • CDG Apps
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return <CBoardPreview />;
}

