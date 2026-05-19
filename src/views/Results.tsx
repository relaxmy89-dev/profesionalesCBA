import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, MessageCircle, Search, Loader2, XCircle, User, Award, Filter, X } from 'lucide-react';
import { categories, cordobaCities, neighborhoodsByCity } from '../data/mockData.ts';
import { useProfessionals } from '../context/ProfessionalContext.tsx';

const Results = () => {
  const { category } = useParams();
  const { professionals, loading } = useProfessionals();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q')?.toLowerCase();

  // Estados para filtros
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || '');
  const [selectedZone, setSelectedZone] = useState(searchParams.get('zone') || '');

  // Sincronizar filtros con la URL si cambian desde fuera
  useEffect(() => {
    const city = searchParams.get('city');
    const zone = searchParams.get('zone');
    if (city !== null) setSelectedCity(city);
    if (zone !== null) setSelectedZone(zone);
    
    // Si hay filtros aplicados, mostrar el panel de filtros
    if (city || zone) setShowFilters(true);
  }, [searchParams]);

  // Obtener ciudades y zonas únicas de los profesionales actuales
  const cities = useMemo(() => {
    return cordobaCities;
  }, []);

  const zones = useMemo(() => {
    // Si la ciudad seleccionada tiene barrios predefinidos, los mostramos
    if (selectedCity && neighborhoodsByCity[selectedCity]) {
      return neighborhoodsByCity[selectedCity];
    }
    
    // Si no hay ciudad seleccionada o no tiene barrios predefinidos, 
    // mostramos solo las zonas que existen en los profesionales actuales para esa ciudad
    const allZones = professionals
      .filter(p => p.zone && (!selectedCity || p.zone.toLowerCase().includes(selectedCity.toLowerCase())))
      .map(p => p.zone.split(',')[0].trim());

    // Normalización avanzada para evitar duplicados como "Alta Cordoba" vs "Alta Córdoba"
    const normalizedMap = new Map();
    allZones.forEach(zone => {
      // Clave de normalización: sin acentos, todo minúsculas, sin espacios extras
      const key = zone.normalize("NFD")
                      .replace(/[\u0300-\u036f]/g, "")
                      .toLowerCase()
                      .trim();
      
      // Si la clave no existe, la guardamos.
      // Si ya existe, preferimos la versión que tenga acentos (más correcta gramaticalmente)
      if (!normalizedMap.has(key)) {
        normalizedMap.set(key, zone);
      } else {
        const existing = normalizedMap.get(key);
        // Si la nueva versión tiene acentos y la vieja no, la actualizamos
        const hasAccent = (str: string) => str.normalize("NFD") !== str;
        if (hasAccent(zone) && !hasAccent(existing)) {
          normalizedMap.set(key, zone);
        }
      }
    });

    return Array.from(normalizedMap.values()).map(z => {
      // Formatear: Primera letra de cada palabra en mayúscula
      return (z as string).split(' ').map((word: string) => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join(' ');
    }).sort();
  }, [professionals, selectedCity]);

  const filteredPros = professionals.filter(pro => {
    const proTrades = Array.isArray(pro.trade) ? pro.trade : [pro.trade];
    const currentCategory = category?.toLowerCase().trim();
    
    // Filtro por Categoría/Búsqueda
    let matchesCategory = false;
    if (currentCategory === 'search' && query) {
      const searchLower = query.toLowerCase().trim();
      matchesCategory = (
        pro.name.toLowerCase().includes(searchLower) || 
        pro.specialty.toLowerCase().includes(searchLower) ||
        proTrades.some(t => t.toLowerCase().trim().includes(searchLower)) ||
        proTrades.some(t => {
          const catName = categories.find(c => c.id.toLowerCase().trim() === t.toLowerCase().trim())?.name.toLowerCase();
          return catName?.includes(searchLower);
        })
      );
    } else {
      matchesCategory = proTrades.some(t => t.toLowerCase().trim() === currentCategory);
    }

    if (!matchesCategory) return false;

    // Filtro por Ciudad
    if (selectedCity && !pro.zone.toLowerCase().includes(selectedCity.toLowerCase())) {
      return false;
    }

    // Filtro por Zona
    if (selectedZone && !pro.zone.toLowerCase().includes(selectedZone.toLowerCase())) {
      return false;
    }

    return true;
  }).sort((a, b) => {
    if (a.recommended && !b.recommended) return -1;
    if (!a.recommended && b.recommended) return 1;
    return 0;
  });

  const categoryName = categories.find(c => c.id === category)?.name || (query ? `Busqueda: ${query}` : 'Profesionales');

  return (
    <div className="flex flex-col flex-1">
      <header className="p-4 flex items-center justify-between bg-white border-b sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={28} />
          </button>
          <h1 className="text-2xl font-bold truncate max-w-[200px]">{categoryName}</h1>
        </div>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={`p-3 rounded-2xl flex items-center gap-2 font-bold transition-all ${showFilters || selectedCity || selectedZone ? 'bg-primary-600 text-white shadow-lg shadow-primary-100' : 'bg-gray-100 text-gray-600'}`}
        >
          <Filter size={20} />
          <span className="hidden sm:inline">Filtros</span>
          {(selectedCity || selectedZone) && (
            <span className="bg-white text-primary-600 w-5 h-5 rounded-full flex items-center justify-center text-xs">
              {Number(!!selectedCity) + Number(!!selectedZone)}
            </span>
          )}
        </button>
      </header>

      {/* Panel de Filtros */}
      {showFilters && (
        <div className="bg-white border-b p-6 space-y-6 animate-in slide-in-from-top duration-300 z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-wider">Ciudad</label>
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-primary-500 transition-colors font-bold text-gray-700"
              >
                <option value="">Todas las ciudades</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-wider">Zona / Barrio</label>
              <select 
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-primary-500 transition-colors font-bold text-gray-700"
              >
                <option value="">Todas las zonas</option>
                {zones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>
          </div>
          
          {(selectedCity || selectedZone) && (
            <button 
              onClick={() => {
                setSelectedCity('');
                setSelectedZone('');
              }}
              className="flex items-center gap-2 text-red-500 font-bold text-sm hover:underline"
            >
              <X size={16} />
              Limpiar filtros
            </button>
          )}
        </div>
      )}

      <main className="p-4 space-y-4 flex-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
            <p className="text-gray-500 font-bold">Buscando profesionales...</p>
          </div>
        ) : filteredPros.length > 0 ? (
          filteredPros.map(pro => (
            <div 
              key={pro.id}
              onClick={() => navigate(`/profile/${pro.id}`)}
              className={`bg-white border-2 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow active:scale-[0.98] ${pro.recommended ? 'border-yellow-400' : 'border-gray-100'}`}
            >
              {pro.recommended && (
                <div className="bg-yellow-400 text-yellow-900 px-4 py-1 flex items-center gap-2 text-sm font-bold">
                  <Award size={16} />
                  <span>RECOMENDADO DE CONFIANZA</span>
                </div>
              )}
              <div className="flex p-5 gap-4">
                {pro.profileImage || (pro.photos && pro.photos[0]) ? (
                  <img 
                    src={pro.profileImage || pro.photos[0]} 
                    alt={pro.name} 
                    className="w-24 h-24 rounded-2xl object-cover border-2 border-gray-50"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 border-2 border-gray-50">
                    <User size={40} />
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-800">{pro.name}</h3>
                    {pro.rating > 0 && (
                      <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                        <Star size={16} className="fill-yellow-500 text-yellow-500" />
                        <span className="font-bold text-yellow-700">{pro.rating}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-primary-600 font-semibold mb-1">{pro.specialty}</p>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <MapPin size={16} />
                    <span>{pro.zone}, Córdoba</span>
                  </div>
                </div>
              </div>
              
              <div className="px-5 pb-5">
                {pro.available !== false ? (
                  <a
                    href={`https://wa.me/${pro.phone}?text=Hola%20${pro.name},%20vi%20tu%20perfil%20en%20Presupuesto%20Ya%20(https://www.puesupuestosya.site)%20y%20quería%20solicitarte%20un%20presupuesto.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full flex items-center justify-center gap-3 bg-green-500 text-white py-4 rounded-2xl text-xl font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-100"
                  >
                    <MessageCircle size={24} />
                    Solicitar Presupuesto
                  </a>
                ) : (
                  <div className="w-full flex items-center justify-center gap-3 bg-gray-100 text-gray-400 py-4 rounded-2xl text-xl font-bold border-2 border-gray-100 cursor-not-allowed">
                    <XCircle size={24} />
                    No Disponible
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 px-6">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <Search size={40} />
            </div>
            <p className="text-gray-500 text-xl font-medium">No encontramos profesionales en esta categoría por ahora.</p>
            <button 
              onClick={() => navigate('/')}
              className="mt-6 text-primary-600 font-bold text-lg"
            >
              Volver al inicio
            </button>
          </div>
        )}

        <footer className="mt-10 py-8 text-center border-t border-gray-100">
          <div className="mb-4 space-y-1">
            <p className="text-gray-500 text-xs font-bold">Soporte Técnico:</p>
            <p className="text-gray-400 text-xs">techprosoftware3@gmail.com</p>
            <p className="text-green-600 text-xs font-bold">WA: 3518685045</p>
          </div>
          <p className="text-gray-400 text-[10px]">© 2024 TechPro Computación</p>
          <button onClick={() => navigate('/terms')} className="text-gray-400 text-[10px] underline mt-1">Términos y Condiciones</button>
        </footer>
      </main>
    </div>
  );
};

export default Results;
