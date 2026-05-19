import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, CreditCard, Loader2, LogIn } from 'lucide-react';
import { useProfessionals } from '../context/ProfessionalContext.tsx';

const Login = () => {
  const navigate = useNavigate();
  const { professionals } = useProfessionals();
  const [formData, setFormData] = useState({
    email: '',
    dni: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Simulación de login: buscar profesional por email y DNI
    const pro = professionals.find(
      p => p.email?.toLowerCase() === formData.email.toLowerCase() && p.dni === formData.dni
    );

    setTimeout(() => {
      if (pro) {
        // En una app real, aquí guardaríamos un token/sesión
        localStorage.setItem('loggedProId', pro.id);
        navigate('/dashboard');
      } else {
        setError('Email o DNI incorrectos. Verificá tus datos.');
      }
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col flex-1">
      <header className="p-4 flex items-center gap-4 bg-white border-b sticky top-0 z-10">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-2xl font-bold">Ingreso Profesionales</h1>
      </header>

      <main className="p-6 flex-1">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-primary-100 text-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <LogIn size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Bienvenido de nuevo</h2>
          <p className="text-gray-500">Ingresá para gestionar tu disponibilidad</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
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

          <div className="space-y-2">
            <label className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <CreditCard size={20} className="text-primary-500" />
              Número de DNI
            </label>
            <input
              required
              type="text"
              placeholder="Sin puntos ni espacios"
              className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-primary-500 outline-none text-xl bg-gray-50 transition-colors"
              value={formData.dni}
              onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
            />
          </div>

          {error && (
            <p className="text-red-500 font-bold text-center bg-red-50 p-3 rounded-xl">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-5 rounded-2xl text-xl font-bold shadow-lg active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : null}
            {isSubmitting ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500">
          ¿No tenés cuenta?{' '}
          <button onClick={() => navigate('/register')} className="text-primary-600 font-bold">
            Registrate acá
          </button>
        </p>
      </main>
    </div>
  );
};

export default Login;
