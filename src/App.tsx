import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  MessageSquare, 
  Calculator, 
  ShieldCheck, 
  Car, 
  Layers, 
  MapPin, 
  Menu, 
  X, 
  Plus, 
  TrendingUp, 
  Fuel, 
  Settings,
  Share2,
  ChevronRight,
  Info,
  Wrench,
  Zap,
  AlertCircle
} from 'lucide-react';
import { CarSpec, PAKISTANI_CARS, FUEL_PRICES, CITIES } from './constants';
import { getCarRecommendation, decodeVIN, troubleshootCar } from './services/geminiService';
import ReactMarkdown from 'react-markdown';

// --- Sub-components ---

const FeatureCard = ({ title, icon: Icon, onClick, description }: any) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 p-6 rounded-3xl flex flex-col items-start gap-4 text-left w-full group relative overflow-hidden"
  >
    <div className="absolute -right-4 -bottom-4 w-16 h-16 border-4 border-white/5 rounded-full" />
    <div className="p-3 bg-red-600 rounded-lg shadow-brand transition-all flex items-center justify-center">
      <Icon className="text-white" size={20} />
    </div>
    <div>
      <h3 className="text-white font-bold tracking-tight text-sm uppercase">{title}</h3>
      <p className="text-white/60 text-[10px] mt-1 leading-relaxed">{description}</p>
    </div>
  </motion.button>
);

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Dash' },
    { id: 'marketplace', icon: Search, label: 'Market' },
    { id: 'ai', icon: MessageSquare, label: 'Concierge' },
    { id: 'tools', icon: Settings, label: 'Systems' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 py-5 px-8 z-50 flex justify-between items-center max-w-lg mx-auto rounded-t-[32px]">
      {tabs.map((tab) => (
        <button 
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1.5 transition-all relative ${
            activeTab === tab.id ? 'text-red-600' : 'text-white/60'
          }`}
        >
          <tab.icon size={20} className={activeTab === tab.id ? 'scale-110 drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]' : ''} />
          <span className="text-[9px] font-bold uppercase tracking-[0.15em]">{tab.label}</span>
          {activeTab === tab.id && (
            <motion.div layoutId="nav-glow" className="absolute -bottom-2 w-1 h-1 bg-red-600 rounded-full shadow-[0_0_10px_red]" />
          )}
        </button>
      ))}
    </nav>
  );
};

// --- Screen Components ---

const HomeScreen = ({ onNavigate }: any) => {
  return (
    <div className="space-y-10 pb-32 pt-10">
      <header className="flex justify-between items-start px-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center rotate-45 shadow-brand">
                 <div className="w-3 h-3 border border-white" />
             </div>
             <h1 className="text-xl font-black text-white tracking-tighter uppercase italic">
               CarMatch<span className="text-red-600">AI</span>
             </h1>
          </div>
          <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em]">Wednesday, Oct 24 • Islamabad</p>
        </div>
        <div className="flex gap-2">
            <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Menu className="text-white/60" size={18} />
            </button>
        </div>
      </header>

      {/* Hero Concierge Banner */}
      <div className="px-6">
        <div 
          onClick={() => onNavigate('ai')}
          className="relative h-[320px] bg-gradient-to-br from-zinc-900 to-black rounded-[40px] p-8 border border-white/10 overflow-hidden group cursor-pointer"
        >
          <div className="relative z-10 flex flex-col h-full">
            <span className="text-red-500 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">AI Concierge</span>
            <h3 className="text-3xl font-bold text-white max-w-[200px] leading-[1.1] mb-auto">Find your perfect drive.</h3>
            <div className="flex gap-2">
                <button className="bg-red-600 text-white px-5 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-brand">
                    Start Discovery
                </button>
                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                    <ChevronRight className="text-white" size={18} />
                </div>
            </div>
          </div>
          
          {/* Geometric Elements */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 border-[15px] border-white/5 rounded-full group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute right-0 top-1/4 opacity-10">
             <div className="w-48 h-24 border border-white/20 rounded-full rotate-45" />
          </div>
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600" 
            className="absolute right-[-20%] bottom-[10%] w-[80%] opacity-40 mix-blend-screen pointer-events-none group-hover:translate-x-4 transition-transform duration-1000"
            alt="Hero Car"
          />
        </div>
      </div>

      {/* Grid Actions */}
      <div className="px-6 grid grid-cols-2 gap-4">
        <FeatureCard 
          title="Comparison" 
          icon={Layers} 
          description="Side-by-side data"
          onClick={() => onNavigate('compare')}
        />
        <FeatureCard 
          title="Fuel Systems" 
          icon={Calculator} 
          description="Efficiency & costs"
          onClick={() => onNavigate('calc')}
        />
      </div>

      {/* Listings Preview */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white font-bold text-sm uppercase tracking-[0.2em] border-l-4 border-red-600 pl-3">Market Pulse</h2>
          <span className="text-red-500 text-[10px] font-black uppercase tracking-widest">Trending Near You</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {PAKISTANI_CARS.map(car => (
            <motion.div 
              key={car.id}
              className="min-w-[280px] bg-zinc-900/50 border border-white/10 rounded-[32px] overflow-hidden p-3"
            >
              <div className="relative h-40 rounded-[24px] overflow-hidden mb-4">
                <img src={car.imageUrl} alt={car.model} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                    <p className="text-white text-[9px] font-black uppercase tracking-widest">{car.year}</p>
                </div>
              </div>
              <div className="px-2 pb-2">
                <h3 className="text-white font-bold text-base leading-tight mb-1">{car.make} {car.model}</h3>
                <p className="text-red-500 font-black text-sm mb-4 tracking-tight">{car.price}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                    <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        <p className="text-white/60 text-[9px] font-bold uppercase tracking-wider">Available</p>
                    </div>
                    <ChevronRight className="text-white/40" size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const MarketplaceScreen = ({ onNavigate }: any) => {
  return (
    <div className="space-y-8 pt-10 px-6 pb-32">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Marketplace</h1>
          <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">Verified local listings</p>
        </div>
        <button 
          onClick={() => onNavigate('vin')}
          className="flex items-center gap-2 px-4 py-2 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-brand"
        >
          <ShieldCheck size={14} /> Global VIN Scan
        </button>
      </header>
      
      {/* Primary Search & Quick VIN */}
      <div className="space-y-3">
        <div className="relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-red-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search make, model, city..." 
            className="w-full bg-white/5 border border-white/20 rounded-[24px] py-4 pl-14 pr-6 text-white text-sm focus:outline-none focus:border-red-600 focus:bg-white/10 transition-all font-medium placeholder:text-white/40"
          />
        </div>
      </div>

      {/* Map Module */}
      <div className="relative h-64 bg-zinc-900 border border-white/10 rounded-[40px] overflow-hidden group">
        <div className="absolute inset-0 bg-geometric opacity-50" />
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                    <p className="text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <MapPin size={12} className="text-red-500" /> Islamabad • Active
                    </p>
                </div>
            </div>
            <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-brand animate-pulse" />
            <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-red-600 rounded-full border-2 border-white" />
            <div className="bg-black/60 backdrop-blur-md p-4 rounded-[24px] border border-white/10">
                <p className="text-white text-[10px] font-bold uppercase tracking-wider">84 Premium listings detected in radius</p>
            </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
        {['All Stock', 'Toyota', 'Honda', 'Suzuki', 'imported', 'Hatchback', 'Luxury SUV'].map(f => (
          <button key={f} className="whitespace-nowrap px-6 py-2.5 bg-white/5 border border-white/10 rounded-full text-white/40 text-[10px] font-black uppercase tracking-widest hover:border-red-600 hover:text-white transition-all">
            {f}
          </button>
        ))}
      </div>

      {/* Listings */}
      <div className="space-y-4">
        {PAKISTANI_CARS.map(car => (
          <div key={car.id} className="flex gap-5 p-4 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/[0.08] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-12 h-12 border-b border-l border-white/5 rounded-bl-[24px]" />
            
            <div className="w-28 h-28 rounded-[24px] overflow-hidden border border-white/5 relative">
                <img src={car.imageUrl} alt={car.model} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <button 
                  onClick={() => onNavigate('vin', car.vin)}
                  className="absolute bottom-2 right-2 p-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/20 text-white/60 hover:text-red-500 transition-colors"
                >
                  <ShieldCheck size={14} />
                </button>
            </div>
            
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="text-white font-bold text-base leading-tight tracking-tight">{car.make} {car.model}</h3>
                <p className="text-white/50 text-[9px] font-black uppercase tracking-widest mt-1.5">{car.year} • {car.transmission} • {car.type}</p>
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                    <p className="text-red-500 font-black text-sm tracking-tighter">{car.price}</p>
                </div>
                <div className="flex gap-2">
                    <button className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 transition-colors">
                        <Share2 size={16} className="text-white" />
                    </button>
                    <button 
                      onClick={() => onNavigate('marketplace')} 
                      className="bg-white text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-red-600 hover:text-white transition-all"
                    >
                      Audit
                    </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AIPilotScreen = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Assalam-o-Alaikum! I'm your CarMatchAI assistant. Looking for a new car? Tell me your budget, family size, and usage and I'll find the best match for you!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiResponse = await getCarRecommendation(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen pt-10 pb-32">
      <div className="px-6 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-brand">
              <MessageSquare className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-white leading-tight uppercase tracking-tighter italic">AI Concierge</h1>
              <div className="text-green-500 text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
              </div>
            </div>
        </div>
        <button className="w-11 h-11 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
            <X className="text-white/40" size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-8 no-scrollbar pb-10">
        {messages.map((m, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={i} 
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-5 rounded-[32px] ${
              m.role === 'user' 
                ? 'bg-red-600 text-white rounded-tr-none shadow-brand' 
                : 'bg-white/5 border border-white/10 text-zinc-300 rounded-tl-none'
            }`}>
              {m.role === 'ai' ? (
                <div className="markdown-body">
                    <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm font-bold leading-relaxed">{m.text}</p>
              )}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 p-4 rounded-full flex gap-1.5 items-center">
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 h-2 bg-red-600 rounded-full" />
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }} className="w-2 h-2 bg-red-600 rounded-full" />
              <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.6 }} className="w-2 h-2 bg-red-600 rounded-full" />
            </div>
          </div>
        )}
      </div>

      <div className="px-6 pb-4">
        <div className="bg-zinc-900 border border-white/10 p-2 rounded-[32px] flex items-center gap-2 group focus-within:border-red-600/50 transition-all">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            type="text" 
            placeholder="Ask me anything about cars in PK..." 
            className="flex-1 bg-transparent px-6 py-3 text-white text-sm focus:outline-none placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="w-12 h-12 bg-red-600 text-white rounded-[24px] flex items-center justify-center shadow-brand active:scale-90 transition-all disabled:opacity-50"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ToolsScreen = ({ setTab }: any) => {
  return (
    <div className="space-y-10 pt-10 px-6 pb-32">
      <header>
        <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Engineering</h1>
        <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">Precision Diagnostic Tools</p>
      </header>
      
      <div className="grid gap-5">
        <ToolAction 
            title="Data Comparison" 
            icon={Layers} 
            desc="Deep-dive spec analysis" 
            onClick={() => setTab('compare')}
        />
        <ToolAction 
            title="Fuel Systems" 
            icon={Calculator} 
            desc="Dynamic cost projections" 
            onClick={() => setTab('calc')}
        />
        <ToolAction 
            title="AutoHelp PK" 
            icon={Wrench} 
            desc="Fix my car troubleshooting" 
            onClick={() => setTab('autohelp')}
        />
        <ToolAction 
            title="VIN Intelligence" 
            icon={ShieldCheck} 
            desc="Specs & pedigree check" 
            onClick={() => setTab('vin')}
        />
        <ToolAction 
            title="Resale Matrix" 
            icon={TrendingUp} 
            desc="Value depreciation curve" 
        />
        <ToolAction 
            title="Fuel Tracker" 
            icon={Fuel} 
            desc="Live local city rates" 
        />
      </div>

      <div className="mt-8 p-6 bg-white/5 rounded-[32px] border border-white/10 flex flex-col gap-4">
        <div className="flex justify-between items-center">
            <h4 className="text-white/80 font-bold text-xs uppercase tracking-widest leading-none">Global Fuel Pulse</h4>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/40 p-4 rounded-2xl border border-white/10">
                <p className="text-white/60 text-[9px] font-bold uppercase mb-1">Petrol</p>
                <p className="text-white font-mono font-bold">272.89</p>
            </div>
            <div className="bg-black/40 p-4 rounded-2xl border border-white/10">
                <p className="text-white/60 text-[9px] font-bold uppercase mb-1">Diesel</p>
                <p className="text-white font-mono font-bold">281.05</p>
            </div>
        </div>
      </div>
    </div>
  );
};

const ToolAction = ({ title, icon: Icon, desc, onClick }: any) => (
    <button 
        onClick={onClick}
        className="flex items-center gap-5 p-6 bg-white/5 border border-white/10 rounded-[32px] text-left hover:bg-white/[0.08] transition-all group relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-16 h-16 border-b border-l border-white/5 rounded-bl-[32px]" />
        <div className="p-3.5 bg-zinc-800 rounded-2xl group-hover:bg-red-600 transition-all shadow-lg group-hover:shadow-brand">
            <Icon size={22} className="text-white/40 group-hover:text-white" />
        </div>
        <div className="flex-1">
            <h3 className="text-white font-black text-sm tracking-tight uppercase italic">{title}</h3>
            <p className="text-white/70 text-[10px] uppercase font-bold tracking-wider mt-0.5">{desc}</p>
        </div>
        <ChevronRight size={20} className="text-white/60 group-hover:translate-x-1 transition-transform" />
    </button>
);

const ComparisonScreen = ({ onBack }: any) => {
    const [selected, setSelected] = useState<CarSpec[]>([]);

    const toggleCar = (car: CarSpec) => {
        const isSelected = selected.find(c => c.id === car.id);
        if (isSelected) {
            setSelected(selected.filter(c => c.id !== car.id));
        } else if (selected.length < 4) {
            setSelected([...selected, car]);
        }
    };

    return (
        <div className="pt-10 px-6 pb-32 space-y-10 min-h-screen bg-[--color-surface-base] bg-geometric">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                    <X className="text-white/80" size={20} />
                </button>
                <div>
                  <h1 className="text-xl font-black text-white uppercase italic tracking-tighter">Spec Analysis</h1>
                  <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em]">{selected.length}/4 Models loaded</p>
                </div>
            </div>

            {/* Selection Tray */}
            <div className="space-y-4">
                <h3 className="text-white/50 text-[10px] uppercase font-black tracking-[0.4em] px-2">Managed Selection</h3>
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                    {selected.length === 0 ? (
                        <div className="w-full py-8 border-2 border-dashed border-white/10 rounded-[32px] flex flex-col items-center justify-center opacity-50">
                            <Plus size={24} className="mb-2 text-white/50" />
                            <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">Add cars from inventory below</p>
                        </div>
                    ) : (
                        selected.map(car => (
                            <motion.div 
                                layout
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                key={car.id} 
                                className="min-w-[140px] relative group"
                            >
                                <div className="aspect-[3/4] bg-white/5 rounded-[32px] border border-red-600/50 overflow-hidden relative">
                                    <img src={car.imageUrl} className="w-full h-full object-cover opacity-60" />
                                    <div className="absolute inset-x-2 bottom-2 bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/10">
                                        <p className="text-white text-[9px] font-bold truncate uppercase tracking-widest leading-none mb-1">{car.model}</p>
                                        <p className="text-red-500 text-[8px] font-black truncate">{car.price.split('-')[0]}</p>
                                    </div>
                                    <button 
                                        onClick={() => toggleCar(car)}
                                        className="absolute top-2 right-2 w-7 h-7 bg-red-600 rounded-full flex items-center justify-center shadow-brand z-10"
                                    >
                                        <X size={14} className="text-white" />
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>

            {selected.length > 1 && (
                <div className="bg-white/5 rounded-[40px] border border-white/10 overflow-hidden overflow-x-auto no-scrollbar">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-white/5">
                                <th className="p-6 text-white/50 font-black text-[9px] uppercase tracking-[0.3em] border-r border-white/10">Parameter</th>
                                {selected.map(car => (
                                    <th key={car.id} className="p-6 text-red-500 text-[11px] font-black uppercase italic tracking-tighter border-r border-white/10">
                                        {car.make} {car.model}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="text-[11px] text-white">
                            <tr className="border-b border-white/10">
                                <td className="p-6 font-bold uppercase tracking-widest text-white/60 bg-white/[0.02] border-r border-white/10">Market Val</td>
                                {selected.map(car => <td key={car.id} className="p-6 border-r border-white/10 font-mono text-zinc-200">{car.price}</td>)}
                            </tr>
                            <tr className="border-b border-white/10">
                                <td className="p-6 font-bold uppercase tracking-widest text-white/60 bg-white/[0.02] border-r border-white/10">Displacement</td>
                                {selected.map(car => <td key={car.id} className="p-6 border-r border-white/10 text-zinc-300 uppercase tracking-tighter">{car.engine}</td>)}
                            </tr>
                            <tr className="border-b border-white/10">
                                <td className="p-6 font-bold uppercase tracking-widest text-white/60 bg-white/[0.02] border-r border-white/10">Efficiency</td>
                                {selected.map(car => <td key={car.id} className="p-6 border-r border-white/10 text-green-400 font-mono">{car.mileage}</td>)}
                            </tr>
                            <tr className="border-b border-white/10">
                                <td className="p-6 font-bold uppercase tracking-widest text-white/60 bg-white/[0.02] border-r border-white/10">Core Safety</td>
                                {selected.map(car => <td key={car.id} className="p-6 border-r border-white/10 text-xs text-zinc-400">{car.safety}</td>)}
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            <div className="space-y-6">
                <h3 className="text-white/50 text-[10px] uppercase font-black tracking-[0.4em] px-2">Diagnostic Inventory</h3>
                <div className="grid gap-3">
                    {PAKISTANI_CARS.map(car => {
                        const isSelected = selected.find(c => c.id === car.id);
                        return (
                            <button 
                                key={car.id} 
                                onClick={() => toggleCar(car)}
                                className={`flex items-center gap-5 p-4 bg-white/5 border rounded-[28px] text-left transition-all group relative overflow-hidden ${
                                    isSelected 
                                        ? 'border-red-600 shadow-brand bg-white/[0.08]' 
                                        : 'border-white/10 hover:bg-white/[0.08]'
                                }`}
                            >
                                <img src={car.imageUrl} className={`w-14 h-14 rounded-2xl object-cover border border-white/10 transition-transform ${isSelected ? 'scale-110' : 'group-hover:scale-105'}`} />
                                <div className="flex-1">
                                    <p className={`text-sm font-black uppercase italic tracking-tighter leading-snug transition-colors ${isSelected ? 'text-red-500' : 'text-white'}`}>
                                        {car.make} {car.model}
                                    </p>
                                    <p className="text-white/70 text-[9px] font-bold uppercase tracking-widest mt-1">{car.price}</p>
                                </div>
                                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                                    isSelected 
                                        ? 'bg-red-600 border-red-500 border-none' 
                                        : 'border-white/10 group-hover:border-red-600'
                                }`}>
                                    {isSelected ? <ShieldCheck size={16} className="text-white" /> : <Plus size={16} className="text-red-500" />}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const CalculatorScreen = ({ onBack }: any) => {
    const [fuelType, setFuelType] = useState('petrol');
    const [distance, setDistance] = useState(30); // km/day
    const [avg, setAvg] = useState(12); // km/l
    
    // @ts-ignore
    const fuelPrice = FUEL_PRICES[fuelType] || 0;
    const dailyCost = (distance / avg) * fuelPrice;
    const monthlyCost = dailyCost * 30;
    const yearlyCost = dailyCost * 365;

    return (
        <div className="pt-10 px-6 pb-32 space-y-10 bg-[--color-surface-base] bg-geometric min-h-screen">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                    <X className="text-white/60" size={20} />
                </button>
                <div>
                  <h1 className="text-xl font-black text-white uppercase italic tracking-tighter">Fuel Projections</h1>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">Efficiency Analysis</p>
                </div>
            </div>

            <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 shadow-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-white/5 rounded-bl-[40px]" />
                
                <div className="relative z-10">
                    <label className="text-white/50 text-[10px] uppercase font-black tracking-[0.3em] block mb-5">Select Propulsion Type</label>
                    <div className="flex gap-2 flex-wrap">
                        {Object.keys(FUEL_PRICES).map(f => (
                            <button 
                                key={f}
                                onClick={() => setFuelType(f)}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${
                                    fuelType === f 
                                        ? 'bg-red-600 text-white border-red-500 shadow-brand' 
                                        : 'bg-white/5 text-white/50 border-white/20'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 relative z-10">
                    <div className="space-y-4">
                        <label className="text-white/50 text-[10px] uppercase font-black tracking-[0.3em] block italic">Daily Operation (KM)</label>
                        <input 
                            type="number" 
                            value={distance} 
                            onChange={(e) => setDistance(Number(e.target.value))}
                            className="w-full bg-black/40 border border-white/20 rounded-2xl py-4 px-6 text-white text-lg font-mono placeholder:text-white/30 focus:outline-none focus:border-red-600 transition-all" 
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-white/50 text-[10px] uppercase font-black tracking-[0.3em] block italic">Vehicle Efficiency (KM/L)</label>
                        <input 
                            type="number" 
                            value={avg} 
                            onChange={(e) => setAvg(Number(e.target.value))}
                            className="w-full bg-black/40 border border-white/20 rounded-2xl py-4 px-6 text-white text-lg font-mono focus:outline-none focus:border-red-600 transition-all" 
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
                <CostCard label="Operating / Day" val={Math.round(dailyCost)} duration="Day" />
                <CostCard label="Operating / Month" val={Math.round(monthlyCost)} duration="Month" accent />
                <CostCard label="Operating / Year" val={Math.round(yearlyCost)} duration="Year" />
            </div>

            <div className="bg-white/5 p-5 rounded-[24px] border border-white/10 flex items-center gap-4">
                <div className="p-2 bg-white/10 rounded-lg">
                    <Info size={16} className="text-red-500" />
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed font-bold uppercase tracking-widest">
                    Based on market rates in Karachi. Efficiency varies by driving morphology and ambient conditions.
                </p>
            </div>
        </div>
    );
};

const CostCard = ({ label, val, duration, accent }: any) => (
    <div className={`p-8 rounded-[40px] border transition-all ${accent ? 'bg-red-600 border-red-500 shadow-brand translate-x-2' : 'bg-white/5 border-white/20'} relative overflow-hidden group`}>
        <h4 className={`text-[10px] font-black uppercase tracking-[0.4em] mb-2 ${accent ? 'text-white/90' : 'text-white/50'}`}>{label}</h4>
        <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-white italic tracking-tighter">PKR {val.toLocaleString()}</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${accent ? 'text-white/90' : 'text-white/50'}`}>/ {duration}</span>
        </div>
        <div className={`absolute top-0 right-0 w-24 h-24 border-b border-l ${accent ? 'border-white/20' : 'border-white/10'} rounded-bl-[40px]`} />
        {accent && <TrendingUp className="absolute bottom-4 right-8 text-white/10" size={56} />}
    </div>
);

const AutoHelpScreen = ({ onBack }: any) => {
  const [model, setModel] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTroubleshoot = async () => {
    if (!model || !symptoms) return;
    setLoading(true);
    const data = await troubleshootCar(model, symptoms);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="pt-10 px-6 pb-32 space-y-10 bg-[--color-surface-base] bg-geometric min-h-screen">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-3 bg-white/10 border border-white/20 rounded-2xl transition-colors hover:bg-white/20">
          <X className="text-zinc-100" size={20} />
        </button>
        <div>
          <h1 className="text-xl font-black text-white uppercase italic tracking-tighter">AutoHelp PK</h1>
          <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em]">Mechanical Diagnosis</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-8 bg-white/5 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-white/5 rounded-bl-[40px]" />
          <div className="space-y-6 relative z-10">
            <div className="space-y-3">
                <label className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] block italic">Vehicle Identity</label>
                <input 
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. Toyota Corolla 2018" 
                  className="w-full bg-black/40 border border-white/20 rounded-[24px] py-4 px-6 text-white text-sm focus:outline-none focus:border-red-600 transition-all font-medium placeholder:text-white/40"
                />
            </div>
            
            <div className="space-y-3">
                <label className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] block italic">Report Symptoms</label>
                <textarea 
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. Engine making knocking sound..." 
                  className="w-full bg-black/40 border border-white/20 rounded-[28px] py-6 px-8 text-white text-sm min-h-[120px] focus:outline-none focus:border-red-600 focus:bg-black/60 transition-all placeholder:text-white/40"
                />
            </div>

            <button 
              onClick={handleTroubleshoot}
              disabled={loading || !model || !symptoms}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-[28px] shadow-brand active:scale-95 transition-all disabled:opacity-20 uppercase tracking-[0.2em] text-xs italic"
            >
              {loading ? 'Analyzing Mechanics...' : 'Diagnose Issue'}
            </button>
          </div>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 p-8 rounded-[40px] border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-16 h-16 border-b border-r border-red-600/20 rounded-br-[32px]" />
            <div className="markdown-body">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            
            <div className="mt-8 flex gap-3">
                <button className="flex-1 bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                    <Share2 size={14} className="text-red-500" /> Share Fix
                </button>
                <button className="flex-1 bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                    <MapPin size={14} className="text-green-500" /> Find Shop
                </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <HelpToken icon={Layers} label="Fuses" />
        <HelpToken icon={Zap} label="Wiring" />
        <HelpToken icon={Info} label="Manuals" />
        <HelpToken icon={AlertCircle} label="Recalls" />
      </div>
    </div>
  );
};

const HelpToken = ({ icon: Icon, label }: any) => (
    <div className="bg-white/5 p-5 rounded-[32px] border border-white/10 flex flex-col items-center gap-3 hover:bg-white/[0.12] transition-all cursor-pointer group">
        <div className="p-3 bg-black/40 rounded-2xl group-hover:bg-red-600 transition-all border border-white/5">
            <Icon size={18} className="text-white/60 group-hover:text-white" />
        </div>
        <span className="text-white/50 text-[9px] font-black uppercase tracking-widest group-hover:text-white transition-colors">{label}</span>
    </div>
);

const VinScreen = ({ onBack, initialVin }: any) => {
  const [vin, setVin] = useState(initialVin || '');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDecode = React.useCallback(async (targetVin: string) => {
    if (targetVin.length < 5) return;
    setLoading(true);
    const data = await decodeVIN(targetVin);
    setResult(data);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    if (initialVin) {
      handleDecode(initialVin);
    }
  }, [initialVin, handleDecode]);

  return (
    <div className="pt-10 px-6 pb-32 space-y-10 bg-[--color-surface-base] bg-geometric min-h-screen">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-3 bg-white/10 border border-white/20 rounded-2xl hover:bg-white/20 transition-colors">
          <X className="text-white/90" size={20} />
        </button>
        <div>
          <h1 className="text-xl font-black text-white uppercase italic tracking-tighter">VIN Intelligence</h1>
          <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em]">Vehicle Pedigree Check</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="p-8 bg-white/5 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-white/5 rounded-bl-[40px]" />
          <label className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] block mb-5 italic text-center">Global Registry Input</label>
          <div className="flex flex-col gap-6 relative z-10">
            <input 
              value={vin}
              onChange={(e) => setVin(e.target.value.toUpperCase())}
              placeholder="ENTER 17-DIGIT VIN CODE" 
              className="w-full bg-black/40 border border-white/20 rounded-[28px] py-6 px-8 text-white text-xl font-mono tracking-[0.2em] text-center focus:outline-none focus:border-red-600 focus:bg-black/60 transition-all placeholder:text-white/30"
            />
            <button 
              onClick={() => handleDecode(vin)}
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-[28px] shadow-brand active:scale-95 transition-all disabled:opacity-50 uppercase tracking-[0.2em] text-xs italic"
            >
              {loading ? 'Analyzing Neural Registry...' : 'Initiate Scan'}
            </button>
          </div>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 p-8 rounded-[40px] border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-16 h-16 border-b border-r border-red-600/20 rounded-br-[32px]" />
            <div className="markdown-body">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            <div className="mt-10 flex gap-4">
                <button className="flex-1 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
                    <Share2 size={16} className="text-red-500" /> Share Data
                </button>
                <button className="flex-1 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
                    <TrendingUp size={16} className="text-red-500" /> Appraise
                </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [vinData, setVinData] = useState<string | undefined>(undefined);

  const handleNavigate = (tab: string, data?: any) => {
    setActiveTab(tab);
    if (tab === 'vin') {
      setVinData(data);
    } else {
      setVinData(undefined);
    }
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen onNavigate={handleNavigate} />;
      case 'marketplace': return <MarketplaceScreen onNavigate={handleNavigate} />;
      case 'ai': return <AIPilotScreen />;
      case 'tools': return <ToolsScreen setTab={handleNavigate} />;
      case 'compare': return <ComparisonScreen onBack={() => handleNavigate('tools')} />;
      case 'calc': return <CalculatorScreen onBack={() => handleNavigate('tools')} />;
      case 'autohelp': return <AutoHelpScreen onBack={() => handleNavigate('tools')} />;
      case 'vin': return <VinScreen onBack={() => handleNavigate('tools')} initialVin={vinData} />;
      default: return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface-base text-zinc-100 font-sans selection:bg-brand selection:text-white max-w-lg mx-auto border-x border-white/10 relative bg-geometric overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {renderActiveScreen()}
        </motion.div>
      </AnimatePresence>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-[10%] w-[300px] h-[300px] bg-white/[0.02] blur-[100px] rounded-full" />
      </div>
    </div>
  );
}
