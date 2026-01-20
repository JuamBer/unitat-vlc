
import React, { useState, useMemo } from 'react';
import { Copy, Check, Info, Sparkles } from 'lucide-react';
import { CONVERTERS, getIcon } from './constants';
import { UnitCategory } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<UnitCategory>('distance');
  const [inputValue, setInputValue] = useState<string>('100');
  const [copied, setCopied] = useState(false);

  const currentConfig = useMemo(() => 
    CONVERTERS.find(c => c.id === activeCategory)!, 
    [activeCategory]
  );

  const results = useMemo(() => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return currentConfig.outputs.map(o => ({ ...o, value: 0 }));
    return currentConfig.outputs.map(o => ({
      ...o,
      value: parseFloat((val * o.factor).toFixed(2))
    }));
  }, [inputValue, currentConfig]);

  const handleCopy = () => {
    const resultsStr = results.map(r => `${r.value} ${r.unit}`).join(' o ');
    const text = `${inputValue} ${currentConfig.inputUnit} son aproximadamente ${resultsStr}. ¡Xe, qué comboi!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 bg-slate-50">
      {/* Header */}
      <header className="w-full max-w-2xl text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-orange-500 rounded-full mb-4 shadow-lg shadow-orange-200">
          <Sparkles className="text-white w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Unitat<span className="text-orange-500 text-5xl">VLC</span>
        </h1>
        <p className="text-slate-600 font-medium px-4">
          El conversor que tu agüelo aprobaría. ¡De la terreta al món!
        </p>
      </header>

      <main className="w-full max-w-2xl bg-white rounded-3xl shadow-xl shadow-blue-100/50 overflow-hidden border border-slate-100">
        {/* Navigation Tabs */}
        <div className="flex bg-slate-50 border-b border-slate-100 overflow-x-auto scrollbar-hide">
          {CONVERTERS.map((conv) => (
            <button
              key={conv.id}
              onClick={() => {
                setActiveCategory(conv.id);
                setCopied(false);
              }}
              className={`flex-1 min-w-[80px] py-4 px-2 flex flex-col items-center gap-1 transition-all duration-300 ${
                activeCategory === conv.id 
                  ? 'bg-white text-blue-700 border-b-2 border-blue-600' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'
              }`}
            >
              {getIcon(conv.icon)}
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                {conv.label}
              </span>
            </button>
          ))}
        </div>

        {/* Converter Body */}
        <div className="p-6 md:p-10">
          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">
              Entrada en {currentConfig.inputUnit}
            </label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full text-3xl font-bold p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition-all text-slate-800"
              placeholder="0"
            />
          </div>

          <div className="relative p-8 bg-blue-600 rounded-3xl text-white shadow-inner overflow-hidden flex flex-col gap-6">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 p-4 opacity-10">
              {getIcon(currentConfig.icon)}
            </div>
            
            <div className="space-y-6">
              {results.map((res, idx) => (
                <div key={idx} className="relative z-10">
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] mb-1 opacity-80">
                    Resultado en {res.unit}
                  </label>
                  <div className="text-4xl md:text-5xl font-black flex items-baseline gap-2 flex-wrap">
                    {res.value}
                    <span className="text-lg font-normal opacity-90">{res.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="mt-2 self-start inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-xl font-bold transition-all active:scale-95 border border-white/10"
            >
              {copied ? <Check className="w-5 h-5 text-green-300" /> : <Copy className="w-5 h-5" />}
              {copied ? '¡Copiado!' : 'Copiar resultados'}
            </button>
          </div>
        </div>

        {/* Fun Fact Section */}
        <div className="px-6 pb-10">
          <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 flex gap-4">
            <div className="flex-shrink-0">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Info className="text-white w-5 h-5" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-orange-900 mb-1 italic">¿Sabías que...?</h4>
              <p className="text-orange-800 text-sm leading-relaxed">
                {currentConfig.fact}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 text-slate-400 text-sm font-medium pb-12 text-center leading-relaxed">
        Hecho con ❤️ en Valencia. <br/>
        <span className="text-xs">¡A vore si mos fem una horchata o una paelleta!</span>
      </footer>

      {/* Mobile Sticky CTA Simulation */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <div className="bg-orange-500 text-white p-4 rounded-full shadow-2xl animate-pulse">
           <Sparkles className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default App;
