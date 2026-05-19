import { useState } from 'react';
import type { ReactNode, FormEvent, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Droplets, Zap, Monitor, Flame, Eraser, Paintbrush, UserPlus, Truck, Key, Wrench, Snowflake, WashingMachine, Scissors, Cpu, LogIn } from 'lucide-react';
import { categories } from '../data/mockData.ts';
import { useProfessionals } from '../context/ProfessionalContext.tsx';

const iconMap: Record<string, ReactNode> = {
  Droplets: <Droplets size={32} />,
  Zap: <Zap size={32} />,
  Monitor: <Monitor size={32} />,
  Flame: <Flame size={32} />,
  Eraser: <Eraser size={32} />,
  Paintbrush: <Paintbrush size={32} />,
  Truck: <Truck size={32} />,
  Key: <Key size={32} />,
  Wrench: <Wrench size={32} />,
  Snowflake: <Snowflake size={32} />,
  WashingMachine: <WashingMachine size={32} />,
  Scissors: <Scissors size={32} />,
  Cpu: <Cpu size={32} />,
};

const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  indigo: 'bg-indigo-100 text-indigo-600',
  orange: 'bg-orange-100 text-orange-600',
  pink: 'bg-pink-100 text-pink-600',
  purple: 'bg-purple-100 text-purple-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  amber: 'bg-amber-100 text-amber-600',
  slate: 'bg-slate-100 text-slate-600',
  cyan: 'bg-cyan-100 text-cyan-600',
  sky: 'bg-sky-100 text-sky-600',
  green: 'bg-green-100 text-green-600',
  teal: 'bg-teal-100 text-teal-600',
  red: 'bg-red-100 text-red-600',
};

const Home = () => {
  const navigate = useNavigate();
  const { professionals } = useProfessionals();
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<typeof categories>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/results/search?q=${searchTerm}`);
      setShowSuggestions(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim().length > 0) {
      // Filtrar categorías y verificar si hay profesionales (disponibles o no)
      const filtered = categories.filter(cat => {
        const matchesName = cat.name.toLowerCase().includes(value.toLowerCase());
        const hasPros = professionals.some(pro => {
          const proTrades = Array.isArray(pro.trade) ? pro.trade : [pro.trade];
          return proTrades.some(t => t.toLowerCase() === cat.id.toLowerCase());
        });
        return matchesName && hasPros;
      });
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (catId: string) => {
    navigate(`/results/${catId}`);
    setShowSuggestions(false);
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="p-6 bg-primary-600 text-white text-center">
        <h1 className="text-3xl font-bold mb-2">Presupuesto Ya</h1>
        <p className="text-primary-100">Encontrá profesionales de confianza en Córdoba</p>
      </header>

      <main className="p-6 flex-1">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="¿Qué servicio buscás?"
              className="w-full p-4 pl-12 rounded-2xl border-2 border-gray-200 text-xl focus:border-primary-500 outline-none transition-colors"
              value={searchTerm}
              onChange={handleInputChange}
              onFocus={() => searchTerm.trim().length > 0 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion.id)}
                  className="w-full p-4 text-left hover:bg-primary-50 flex items-center gap-3 border-b border-gray-50 last:border-b-0"
                >
                  <div className={`p-2 rounded-lg ${colorMap[suggestion.color] || 'text-primary-500'}`}>
                    {iconMap[suggestion.icon]}
                  </div>
                  <span className="text-lg font-semibold text-gray-700">{suggestion.name}</span>
                </button>
              ))}
            </div>
          )}

          <button 
            type="submit"
            className="mt-4 w-full bg-primary-500 text-white py-4 rounded-2xl text-xl font-bold shadow-lg active:scale-95 transition-transform"
          >
            Buscar
          </button>
        </form>

        {/* Categories Grid */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Categorías</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(`/results/${cat.id}`)}
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-100 rounded-3xl hover:border-primary-300 hover:bg-primary-50 transition-all shadow-sm"
              >
                <div className={`mb-3 p-4 rounded-2xl ${colorMap[cat.color] || 'text-primary-600 bg-primary-100'}`}>
                  {iconMap[cat.icon]}
                </div>
                <span className="text-lg font-semibold text-gray-700">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Professional CTA */}
        <div className="mt-auto pt-6 border-t border-gray-100">
          <p className="text-center text-gray-600 font-bold mb-4">¿Sos profesional? Registrate o iniciá sesión</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/register')}
              className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-100 text-gray-700 rounded-2xl text-sm font-bold hover:bg-gray-200 transition-colors"
            >
              <UserPlus size={20} />
              Registrate
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex flex-col items-center justify-center gap-2 p-4 bg-primary-50 text-primary-700 rounded-2xl text-sm font-bold hover:bg-primary-100 transition-colors border-2 border-primary-100"
            >
              <LogIn size={20} />
              Ingresar
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-100 text-center pb-6">
          <p className="text-gray-400 text-sm font-medium">© 2024 TechPro Computación</p>
          <p className="text-gray-400 text-xs mb-4">Todos los derechos reservados</p>
          
          <div className="mb-6 space-y-2">
            <p className="text-gray-500 text-sm font-bold">Soporte Técnico:</p>
            <a href="mailto:techprosoftware3@gmail.com" className="block text-primary-500 text-sm hover:underline">techprosoftware3@gmail.com</a>
            <a href="https://wa.me/5493518685045" target="_blank" rel="noopener noreferrer" className="block text-green-600 text-sm font-bold hover:underline">WhatsApp: 3518685045</a>
          </div>

          <button 
            onClick={() => navigate('/terms')}
            className="text-gray-400 text-xs hover:underline"
          >
            Términos y Condiciones
          </button>
        </footer>
      </main>
    </div>
  );
};

export default Home;
