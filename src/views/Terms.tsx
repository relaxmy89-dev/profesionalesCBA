import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const Terms = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1 bg-white">
      <header className="p-4 flex items-center gap-4 bg-white border-b sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={28} />
        </button>
        <h1 className="text-2xl font-bold">Términos y Condiciones</h1>
      </header>

      <main className="p-6 space-y-6 text-gray-700 leading-relaxed overflow-y-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-4">
            <ShieldCheck size={32} />
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">TechPro Computación</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">1. Aceptación de Términos</h2>
          <p>Al utilizar la plataforma "Presupuesto Ya", usted acepta cumplir con estos términos y condiciones de uso en su totalidad.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">2. Naturaleza del Servicio</h2>
          <p>"Presupuesto Ya" es un directorio que conecta a clientes con profesionales independientes. TechPro Computación no es responsable por la calidad del trabajo, presupuestos o acuerdos realizados entre las partes.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">3. Responsabilidad del Profesional</h2>
          <p>Los profesionales registrados garantizan que la información proporcionada (incluyendo DNI y especialidades) es verídica y que cuentan con la capacidad técnica para realizar los servicios ofrecidos.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">4. Privacidad de Datos</h2>
          <p>Sus datos personales son utilizados únicamente para la funcionalidad de la plataforma. TechPro Computación se compromete a no vender ni distribuir su información a terceros.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">5. Derechos Reservados</h2>
          <p>© 2024 TechPro Computación. Todos los derechos reservados. Queda prohibida la reproducción total o parcial de esta aplicación sin autorización previa.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-800">6. Soporte Técnico</h2>
          <p>Para consultas técnicas, problemas con la plataforma o reportes de errores, puede contactarnos a través de los siguientes medios:</p>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2">
            <p className="flex items-center gap-2">
              <span className="font-bold">Email:</span>
              <a href="mailto:techprosoftware3@gmail.com" className="text-primary-600 hover:underline">techprosoftware3@gmail.com</a>
            </p>
            <p className="flex items-center gap-2">
              <span className="font-bold">WhatsApp:</span>
              <a href="https://wa.me/5493518685045" target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:underline">3518685045</a>
            </p>
          </div>
        </section>

        <div className="pt-10 pb-6 text-center text-gray-400 text-sm">
          <p>Última actualización: Mayo 2024</p>
          <p>Córdoba, Argentina</p>
        </div>
      </main>
    </div>
  );
};

export default Terms;
