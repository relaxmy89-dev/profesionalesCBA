import { useState } from 'react';
import type { FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, MessageCircle, Calendar, Send, User, Loader2, XCircle, Award, Mail, FileText } from 'lucide-react';
import { useProfessionals } from '../context/ProfessionalContext.tsx';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProfessionalById, addComment, loading } = useProfessionals();
  
  const pro = getProfessionalById(id || '');
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
        <p className="text-gray-500 font-bold">Cargando perfil...</p>
      </div>
    );
  }

  if (!pro) return (
    <div className="p-10 text-center">
      <p className="text-xl font-bold mb-4">Profesional no encontrado</p>
      <button onClick={() => navigate('/')} className="text-primary-600 font-bold">Volver al inicio</button>
    </div>
  );

  const handleSubmitComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !userName.trim() || !userEmail.trim()) return;

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      alert('Por favor, ingresá un correo electrónico válido.');
      return;
    }

    setIsSubmitting(true);
    try {
      await addComment(pro.id, {
        user: userName,
        text: newComment,
        rating: rating,
        date: new Date().toISOString().split('T')[0]
      });

      // Limpiamos el formulario
      setNewComment('');
      setUserName('');
      setUserEmail('');
      setRating(5);
      alert('¡Gracias por tu comentario!');
    } catch (err) {
      alert('Error al publicar el comentario. Intentá de nuevo.');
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
        <h1 className="text-2xl font-bold truncate">Perfil de {pro.name.split(' ')[0]}</h1>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Profile Info Header (Simplified) */}
        <div className="p-6 bg-white">
          <div className="flex justify-between items-start">
            <div className="flex gap-4 items-start">
              <div className="relative">
                {pro.profileImage ? (
                  <img 
                    src={pro.profileImage} 
                    alt={pro.name} 
                    className={`w-24 h-24 rounded-full object-cover border-4 shadow-lg bg-white ${pro.recommended ? 'border-yellow-400' : 'border-primary-50'}`}
                  />
                ) : (
                  <div className={`w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border-4 shadow-lg ${pro.recommended ? 'border-yellow-400' : 'border-white'}`}>
                    <User size={48} />
                  </div>
                )}
                {pro.recommended && (
                  <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 p-1.5 rounded-full shadow-md border-2 border-white">
                    <Award size={20} />
                  </div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-3xl font-bold text-gray-800">{pro.name}</h2>
                  {pro.recommended && (
                    <span className="bg-yellow-100 text-yellow-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-yellow-200 uppercase">
                      Recomendado
                    </span>
                  )}
                </div>
                <p className="text-primary-600 text-xl font-semibold mb-2">{pro.specialty}</p>
                <div className="flex items-center gap-2 text-gray-500 text-lg">
                  <MapPin size={20} />
                  <span>{pro.zone}, Córdoba</span>
                </div>
              </div>
            </div>
            {pro.rating > 0 && (
              <div className="flex flex-col items-center gap-1 bg-yellow-50 p-4 rounded-2xl border-2 border-yellow-100">
                <Star size={32} className="fill-yellow-500 text-yellow-500" />
                <span className="text-2xl font-black text-yellow-700">{pro.rating}</span>
              </div>
            )}
          </div>

          {/* Availability Status */}
          {pro.available === false && (
            <div className="mt-6 p-4 bg-red-50 border-2 border-red-100 rounded-3xl flex items-center gap-3 text-red-700">
              <XCircle size={28} />
              <div>
                <p className="text-xl font-bold">No Disponible</p>
                <p className="text-sm opacity-80">Este profesional ha pausado su cuenta temporalmente.</p>
              </div>
            </div>
          )}
        </div>

        {/* Description Section */}
        {pro.description && (
          <div className="px-6 pb-4">
            <div className="bg-gray-50 p-6 rounded-[32px] border-2 border-gray-100">
              <h3 className="text-lg font-black text-gray-400 uppercase flex items-center gap-2 mb-3">
                <FileText size={18} /> Sobre mí
              </h3>
              <p className="text-gray-700 text-xl leading-relaxed whitespace-pre-wrap font-medium">
                {pro.description}
              </p>
            </div>
          </div>
        )}

        {/* Comments Section */}
        <div className="p-6 space-y-6">
          {/* Add Comment Form */}
          <div className="pt-6 border-t border-gray-100">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Dejar una opinión</h3>
            <form onSubmit={handleSubmitComment} className="bg-primary-50 p-5 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-gray-700">Calificación:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1"
                    >
                      <Star 
                        size={28} 
                        className={`${star <= rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <User className="absolute left-4 top-4 text-gray-400" size={20} />
                <input
                  required
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full p-4 pl-12 rounded-2xl border-2 border-white focus:border-primary-500 outline-none text-lg bg-white transition-colors"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
                <input
                  required
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="w-full p-4 pl-12 rounded-2xl border-2 border-white focus:border-primary-500 outline-none text-lg bg-white transition-colors"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </div>

              <textarea
                required
                placeholder="Contanos tu experiencia..."
                className="w-full p-4 rounded-2xl border-2 border-white focus:border-primary-500 outline-none text-lg bg-white transition-colors min-h-[100px]"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-4 rounded-2xl text-xl font-bold shadow-lg active:scale-95 transition-all disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                {isSubmitting ? 'Publicando...' : 'Publicar Comentario'}
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Comentarios ({pro.comments.length})</h3>
            <div className="space-y-4">
              {pro.comments.map(comment => (
                <div key={comment.id} className="bg-gray-50 p-5 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-lg">{comment.user}</span>
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Star size={16} className="fill-yellow-600" />
                      <span className="font-bold">{comment.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg italic">"{comment.text}"</p>
                  <div className="mt-3 flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar size={14} />
                    <span>{comment.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="p-6 bg-white border-t sticky bottom-0">
        {pro.available !== false ? (
          <a
            href={`https://wa.me/${pro.phone}?text=Hola%20${pro.name},%20vi%20tu%20perfil%20en%20Presupuesto%20Ya%20(https://www.puesupuestosya.site)%20y%20quería%20solicitarte%20un%20presupuesto.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-green-500 text-white py-5 rounded-3xl text-2xl font-bold hover:bg-green-600 transition-colors shadow-2xl shadow-green-200"
          >
            <MessageCircle size={32} />
            Enviar WhatsApp
          </a>
        ) : (
          <div className="w-full flex items-center justify-center gap-3 bg-gray-100 text-gray-400 py-5 rounded-3xl text-2xl font-bold border-2 border-gray-100 cursor-not-allowed">
            <XCircle size={32} />
            Perfil No Disponible
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
