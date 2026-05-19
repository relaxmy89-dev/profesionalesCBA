import { useState, useRef, useMemo } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Phone, MapPin, Briefcase, Camera, X, CreditCard, Loader2, Mail, ChevronDown, FileText } from 'lucide-react';
import { categories, cordobaCities, neighborhoodsByCity } from '../data/mockData.ts';
import { useProfessionals } from '../context/ProfessionalContext.tsx';
import type { Professional } from '../data/mockData.ts';

const Register = () => {
  const navigate = useNavigate();
  const { addProfessional } = useProfessionals();
  const profileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    trades: [] as string[],
    city: 'Córdoba',
    neighborhood: '',
    customZone: '',
    phone: '',
    dni: '',
    description: '',
  });

  const neighborhoods = useMemo(() => {
    return neighborhoodsByCity[formData.city] || [];
  }, [formData.city]);

  const cities = useMemo(() => {
    return cordobaCities;
  }, []);
  
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!profileImage) {
      alert('La foto de perfil es obligatoria');
      profileInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (formData.dni.length < 7 || formData.dni.length > 8) {
      alert('El DNI debe tener 7 u 8 dígitos.');
      return;
    }

    if (formData.phone.length < 10) {
      alert('El número de celular debe tener al menos 10 dígitos (incluyendo código de área sin el 0 y sin el 15).');
      return;
    }

    setIsSubmitting(true);
    try {
      const specialtyNames = formData.trades
        .map(t => categories.find(c => c.id === t)?.name)
        .filter(Boolean)
        .join(', ');

      const zoneName = (formData.neighborhood && formData.neighborhood !== 'OTRA') 
        ? formData.neighborhood 
        : (formData.customZone || formData.city);
      const finalZone = `${zoneName}, ${formData.city}`;

      const newPro: Professional = {
        id: '', // Supabase generará el UUID
        name: formData.name,
        trade: formData.trades,
        specialty: specialtyNames || 'Profesional',
        email: formData.email,
        available: true,
        zone: finalZone,
        phone: formData.phone.startsWith('549') ? formData.phone : `549${formData.phone}`,
        rating: 0,
        comments: [],
        description: formData.description,
        photos: [],
        profileImage: profileImage,
        dni: formData.dni,
        dniPhotos: []
      };

      await addProfessional(newPro);
      alert('¡Registro exitoso! Ya figuras en la lista de profesionales.');
      navigate('/');
    } catch (err: any) {
      console.error('Registration error:', err);
      let errorMessage = 'Hubo un error al registrarte.';
      
      if (err.message?.includes('duplicate key')) {
        errorMessage = 'Este profesional (DNI o Teléfono) ya se encuentra registrado.';
      } else if (err.message) {
        errorMessage += ` Detalle: ${err.message}`;
      } else {
        errorMessage += ' Por favor verifica tu conexión a internet o intenta más tarde.';
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <header className="p-4 flex items-center gap-4 bg-white border-b sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-2xl font-bold">Registro de Profesional</h1>
      </header>

      <main className="p-6 flex-1">
        <p className="text-gray-600 text-lg mb-8">
          Completá tus datos para que los clientes puedan encontrarte y contactarte por WhatsApp.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image Upload */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <div 
                onClick={() => profileInputRef.current?.click()}
                className={`w-32 h-32 rounded-full border-4 shadow-md overflow-hidden flex items-center justify-center cursor-pointer transition-colors ${!profileImage ? 'border-red-200 bg-red-50 hover:bg-red-100' : 'border-white bg-gray-100 hover:bg-gray-200'}`}
              >
                {profileImage ? (
                  <img src={profileImage} alt="Perfil" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center text-red-400">
                    <User size={40} />
                    <span className="text-[10px] font-bold mt-1 uppercase">Foto Obligatoria</span>
                  </div>
                )}
              </div>
              {profileImage && (
                <button 
                  type="button"
                  onClick={() => setProfileImage(null)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full shadow-lg"
                >
                  <X size={16} />
                </button>
              )}
              <button 
                type="button"
                onClick={() => profileInputRef.current?.click()}
                className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full shadow-lg border-2 border-white"
              >
                <Camera size={18} />
              </button>
            </div>
            <input 
              type="file" 
              ref={profileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleProfileImageChange}
            />
            <label className={`text-sm font-bold mt-3 ${!profileImage ? 'text-red-500' : 'text-gray-500'}`}>Tu foto de perfil (Obligatoria)</label>
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <User size={20} className="text-primary-500" />
              Nombre Completo
            </label>
            <input
              required
              type="text"
              placeholder="Ej: Juan Pérez"
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <Mail size={20} className="text-primary-500" />
              Email
            </label>
            <input
              required
              type="email"
              placeholder="tu@email.com"
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          {/* DNI Field */}
          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <CreditCard size={20} className="text-primary-500" />
              Número de DNI
            </label>
            <input
              required
              type="number"
              placeholder="Tu número de documento"
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors"
              value={formData.dni}
              onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <Briefcase size={20} className="text-primary-500" />
              Rubros / Servicios (Elegí hasta 3)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => {
                const isSelected = formData.trades.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        setFormData({ ...formData, trades: formData.trades.filter(t => t !== cat.id) });
                      } else if (formData.trades.length < 3) {
                        setFormData({ ...formData, trades: [...formData.trades, cat.id] });
                      } else {
                        alert('Podés seleccionar hasta 3 rubros');
                      }
                    }}
                    className={`p-3 rounded-2xl border-2 transition-all text-sm font-bold flex items-center gap-2 ${
                      isSelected 
                        ? 'bg-primary-50 border-primary-500 text-primary-700' 
                        : 'bg-white border-gray-100 text-gray-500 hover:border-primary-200'
                    }`}
                  >
                    <div className={isSelected ? 'text-primary-600' : 'text-gray-300'}>
                      {/* Aquí podrías poner un check o el icono pequeño */}
                      <div className={`w-4 h-4 rounded-full border-2 ${isSelected ? 'bg-primary-500 border-primary-500' : 'border-gray-200'}`} />
                    </div>
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
                <MapPin size={20} className="text-primary-500" />
                Ciudad
              </label>
              <div className="relative">
                <select
                  required
                  className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors appearance-none font-medium"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value, neighborhood: '', customZone: '' })}
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
                <MapPin size={20} className="text-primary-500" />
                {neighborhoods.length > 0 ? 'Barrio / Zona' : 'Especificar Zona (Opcional)'}
              </label>
              
              {neighborhoods.length > 0 ? (
                <div className="relative">
                  <select
                    required
                    className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors appearance-none font-medium"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  >
                    <option value="">Seleccionar barrio...</option>
                    {neighborhoods.map(nb => (
                      <option key={nb} value={nb}>{nb}</option>
                    ))}
                    <option value="OTRA">Otra zona / No figura</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              ) : null}

              {(neighborhoods.length === 0 || formData.neighborhood === 'OTRA') && (
                <input
                  type="text"
                  placeholder="Ej: Centro, Km 5, etc."
                  className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors mt-2"
                  value={formData.customZone}
                  onChange={(e) => setFormData({ ...formData, customZone: e.target.value })}
                  required={neighborhoods.length === 0}
                />
              )}
            </div>
          </div>

          {/* Descripción del Perfil */}
          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <FileText size={20} className="text-primary-500" />
              Descripción del Perfil
            </label>
            <textarea
              required
              placeholder="Contanos sobre tu experiencia, los trabajos que realizás y por qué deberían contratarte..."
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-lg bg-gray-50 transition-colors min-h-[150px] resize-none"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Contacto */}
          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <Phone size={20} className="text-primary-500" />
              Número de Celular
            </label>
            <input
              required
              type="tel"
              placeholder="Ej: 3512345678"
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <p className="text-sm text-gray-400 pl-2">Incluí el código de área sin el 0 y sin el 15.</p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-5 rounded-3xl text-2xl font-bold shadow-xl active:scale-95 transition-transform mt-8 disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="animate-spin inline-block mr-2" /> : null}
            {isSubmitting ? 'Registrando...' : 'Registrarme como Profesional de Confianza'}
          </button>
        </form>
      </main>
    </div>
  );
};

export default Register;
