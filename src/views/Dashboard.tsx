import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Power, Settings, ExternalLink, LogOut, CheckCircle, XCircle, FileText, Plus, Trash2, Download, X, Award, Sparkles, Calendar as CalendarIcon, MapPin, Phone, Mail, Briefcase, ChevronDown, Loader2 } from 'lucide-react';
import { useProfessionals } from '../context/ProfessionalContext.tsx';
import { categories, cordobaCities, neighborhoodsByCity } from '../data/mockData.ts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Dashboard = () => {
  const navigate = useNavigate();
  const { professionals, updateProfessional } = useProfessionals();
  const [pro, setPro] = useState<any>(null);
  
  // Estados para el presupuesto
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [budgetItems, setBudgetItems] = useState([{ description: '', price: '' }]);
  const [clientName, setClientName] = useState('');
  const [validDays, setValidDays] = useState('15');

  // Estados para la edición de perfil
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loggedId = localStorage.getItem('loggedProId');
    if (!loggedId) {
      navigate('/login');
      return;
    }
    const currentPro = professionals.find(p => p.id === loggedId);
    if (currentPro) {
      setPro(currentPro);
      // Solo inicializar editData si no está abierto el modal para no pisar cambios
      if (!isEditModalOpen) {
        const zoneParts = currentPro.zone.split(',');
        const neighborhood = zoneParts[0]?.trim() || '';
        const city = zoneParts[1]?.trim() || '';
        
        setEditData({
          ...currentPro,
          city: city,
          neighborhood: neighborhood,
          description: currentPro.description || '',
          customZone: ''
        });
      }
    }
  }, [professionals, navigate, isEditModalOpen]);

  const neighborhoods = useMemo(() => {
    if (!editData?.city) return [];
    return neighborhoodsByCity[editData.city] || [];
  }, [editData?.city]);

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pro) return;

    setIsSaving(true);
    try {
      const zoneName = (editData.neighborhood && editData.neighborhood !== 'OTRA') 
        ? editData.neighborhood 
        : (editData.customZone || editData.city);
      const finalZone = `${zoneName}, ${editData.city}`;

      const updatedPro = {
        ...pro,
        specialty: editData.specialty,
        trade: editData.trade,
        phone: editData.phone,
        email: editData.email,
        description: editData.description,
        zone: finalZone
      };

      await updateProfessional(updatedPro);
      setPro(updatedPro);
      setIsEditModalOpen(false);
      alert('¡Perfil actualizado con éxito!');
    } catch (err) {
      alert('Error al actualizar el perfil.');
    } finally {
      setIsSaving(false);
    }
  };

  const toggleTrade = (tradeId: string) => {
    const currentTrades = [...editData.trade];
    if (currentTrades.includes(tradeId)) {
      if (currentTrades.length > 1) {
        setEditData({ ...editData, trade: currentTrades.filter(t => t !== tradeId) });
      } else {
        alert('Debes seleccionar al menos un servicio.');
      }
    } else {
      setEditData({ ...editData, trade: [...currentTrades, tradeId] });
    }
  };

  const toggleAvailability = async () => {
    if (!pro) return;
    
    const updatedPro = { ...pro, available: !pro.available };
    setPro(updatedPro); // Actualización inmediata de la UI
    await updateProfessional(updatedPro);
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedProId');
    navigate('/');
  };

  const addBudgetItem = () => {
    setBudgetItems([...budgetItems, { description: '', price: '' }]);
  };

  const removeBudgetItem = (index: number) => {
    setBudgetItems(budgetItems.filter((_, i) => i !== index));
  };

  const updateBudgetItem = (index: number, field: string, value: string) => {
    const newItems = [...budgetItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setBudgetItems(newItems);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();
    
    // Encabezado
    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235); // primary-600
    doc.text('PRESUPUESTO', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Fecha: ${date}`, 20, 40);
    doc.text(`Profesional: ${pro.name}`, 20, 50);
    doc.text(`Rubro: ${pro.specialty}`, 20, 60);
    doc.text(`Contacto: ${pro.phone}`, 20, 70);
    
    if (clientName) {
      doc.text(`Cliente: ${clientName}`, 20, 85);
    }
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Presupuesto válido por ${validDays} días.`, 20, clientName ? 92 : 82);

    // Tabla de items
    const tableData = budgetItems.map(item => [
      item.description,
      `$${Number(item.price).toLocaleString()}`
    ]);
    
    const total = budgetItems.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
    tableData.push(['TOTAL', `$${total.toLocaleString()}`]);

    autoTable(doc, {
      startY: clientName ? 100 : 90,
      head: [['Descripción del Servicio', 'Precio']],
      body: tableData,
      headStyles: { fillColor: [37, 99, 235] },
      footStyles: { fontStyle: 'bold' },
      theme: 'grid'
    });

    doc.save(`Presupuesto_${pro.name.replace(' ', '_')}_${date}.pdf`);
    setIsBudgetModalOpen(false);
    setBudgetItems([{ description: '', price: '' }]);
    setClientName('');
  };

  if (!pro) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center p-10 text-center">
        <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-bold text-gray-800">Cargando tu panel...</h2>
        <p className="text-gray-500 mt-2">Si esto tarda mucho, intentá iniciar sesión de nuevo.</p>
        <button 
          onClick={() => navigate('/login')}
          className="mt-6 text-primary-600 font-bold underline"
        >
          Ir al Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 relative">
      <header className="p-4 flex items-center justify-between bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={28} />
          </button>
          <h1 className="text-2xl font-bold">Mi Panel</h1>
        </div>
        <button onClick={handleLogout} className="text-red-500 p-2">
          <LogOut size={24} />
        </button>
      </header>

      <main className="p-6 flex-1 space-y-8">
        {/* Perfil Card */}
        <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <img 
              src={pro.profileImage || 'https://via.placeholder.com/150'} 
              alt={pro.name} 
              className="w-20 h-20 rounded-2xl object-cover border-2 border-primary-50"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{pro.name}</h2>
              <p className="text-primary-600 font-semibold">{pro.specialty}</p>
            </div>
          </div>

          {/* Status Badge */}
          <div className={`flex items-center gap-3 p-4 rounded-2xl ${pro.available ? 'bg-green-50 text-green-700 border-2 border-green-100' : 'bg-red-50 text-red-700 border-2 border-red-100'}`}>
            {pro.available ? <CheckCircle size={24} /> : <XCircle size={24} />}
            <span className="text-lg font-bold">
              Estado: {pro.available ? 'Disponible para trabajos' : 'No disponible (Pausado)'}
            </span>
          </div>
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={() => setIsBudgetModalOpen(true)}
            className="flex items-center justify-between p-6 bg-primary-600 text-white rounded-3xl shadow-lg shadow-primary-100 hover:bg-primary-700 transition-all"
          >
            <div className="flex items-center gap-4">
              <FileText size={32} />
              <div className="text-left">
                <span className="block text-xl font-bold">Generar Presupuesto</span>
                <span className="text-sm opacity-90">Armá un PDF para tus clientes</span>
              </div>
            </div>
        </button>

        {/* Publicidad: Profesional Recomendado */}
        <div className={`p-6 rounded-3xl border-2 transition-all ${pro.recommended ? 'bg-yellow-50 border-yellow-200' : 'bg-gradient-to-br from-primary-600 to-primary-700 border-transparent text-white shadow-xl shadow-primary-100'}`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl ${pro.recommended ? 'bg-yellow-400 text-yellow-900' : 'bg-white/20 text-white'}`}>
              <Award size={32} />
            </div>
            <div className="flex-1">
              <h3 className={`text-xl font-bold mb-1 ${pro.recommended ? 'text-yellow-900' : 'text-white'}`}>
                {pro.recommended ? '¡Sos Profesional Recomendado!' : 'Aparecé primero en las búsquedas'}
              </h3>
              <p className={`text-sm mb-4 ${pro.recommended ? 'text-yellow-700' : 'text-primary-100'}`}>
                {pro.recommended 
                  ? (pro.recommendedUntil 
                      ? `Tu insignia está activa hasta el ${new Date(pro.recommendedUntil).toLocaleDateString('es-AR')}.`
                      : 'Tu insignia está activa por tiempo ilimitado.')
                  : 'Aumentá tus clientes por solo $5.000 ARS mensuales. Aparecé al principio de la lista y destacate con una insignia dorada.'}
              </p>
              
              {!pro.recommended ? (
                <a
                  href={`https://wa.me/5493518685045?text=Hola,%20soy%20${pro.name}%20y%20quiero%20solicitar%20el%20servicio%20de%20Profesional%20Recomendado%20en%20Presupuesto%20Ya.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-primary-600 px-6 py-3 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-all"
                >
                  <Sparkles size={18} />
                  Solicitar Recomendación
                </a>
              ) : (
                <div className="flex items-center gap-2 text-yellow-700 font-bold text-sm">
                  <CalendarIcon size={18} />
                  <span>Renovación disponible próximamente</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={toggleAvailability}
            className={`flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${pro.available ? 'bg-red-50 border-red-100 text-red-700' : 'bg-green-50 border-green-100 text-green-700'}`}
          >
            <div className="flex items-center gap-4">
              <Power size={32} />
              <div className="text-left">
                <span className="block text-xl font-bold">{pro.available ? 'Desactivar Cuenta' : 'Activar Cuenta'}</span>
                <span className="text-sm opacity-80">{pro.available ? 'Dejarás de aparecer en las búsquedas' : 'Volverás a aparecer en las búsquedas'}</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate(`/profile/${pro.id}`)}
            className="flex items-center justify-between p-6 bg-white border-2 border-gray-100 rounded-3xl text-gray-700 hover:border-primary-200 transition-all"
          >
            <div className="flex items-center gap-4">
              <ExternalLink size={32} className="text-primary-500" />
              <div className="text-left">
                <span className="block text-xl font-bold">Ver mi perfil público</span>
                <span className="text-sm text-gray-400">Cómo te ven los clientes</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setIsEditModalOpen(true)}
            className="flex items-center justify-between p-6 bg-white border-2 border-gray-100 rounded-3xl text-gray-700 hover:border-primary-200 transition-all"
          >
            <div className="flex items-center gap-4">
              <Settings size={32} className="text-primary-500" />
              <div className="text-left">
                <span className="block text-xl font-bold">Editar mis datos</span>
                <span className="text-sm text-gray-400">Actualizá tu contacto y servicios</span>
              </div>
            </div>
          </button>
        </div>

        <footer className="mt-12 py-8 text-center border-t border-gray-100">
          <div className="mb-4 space-y-1">
            <p className="text-gray-500 text-xs font-bold">Soporte Técnico:</p>
            <p className="text-gray-400 text-xs">techprosoftware3@gmail.com</p>
            <p className="text-green-600 text-xs font-bold">WhatsApp: 3518685045</p>
          </div>
          <p className="text-gray-400 text-[10px]">© 2024 TechPro Computación</p>
          <button onClick={() => navigate('/terms')} className="text-gray-400 text-[10px] underline mt-1">Términos y Condiciones</button>
        </footer>
      </main>

      {/* Budget Modal */}
      {isBudgetModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-md rounded-t-[40px] sm:rounded-[40px] p-8 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Nuevo Presupuesto</h2>
              <button onClick={() => setIsBudgetModalOpen(false)} className="p-2 bg-gray-100 rounded-full">
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">Nombre del Cliente (Opcional)</label>
                <input
                  type="text"
                  placeholder="Ej: Juan Gómez"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">Válido por (Días)</label>
                <input
                  type="number"
                  placeholder="Ej: 15"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors"
                  value={validDays}
                  onChange={(e) => setValidDays(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-500 uppercase">Items del Presupuesto</label>
                {budgetItems.map((item, index) => (
                  <div key={index} className="flex gap-2 items-start bg-gray-50 p-3 rounded-2xl border-2 border-gray-100">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="Descripción"
                        className="w-full p-2 bg-transparent border-b-2 border-gray-200 focus:border-primary-500 outline-none text-sm"
                        value={item.description}
                        onChange={(e) => updateBudgetItem(index, 'description', e.target.value)}
                      />
                      <input
                        type="number"
                        placeholder="Precio $"
                        className="w-full p-2 bg-transparent border-b-2 border-gray-200 focus:border-primary-500 outline-none text-sm font-bold"
                        value={item.price}
                        onChange={(e) => updateBudgetItem(index, 'price', e.target.value)}
                      />
                    </div>
                    {budgetItems.length > 1 && (
                      <button onClick={() => removeBudgetItem(index)} className="p-2 text-red-400">
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}
                
                <button
                  onClick={addBudgetItem}
                  className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-bold hover:bg-gray-50 transition-colors"
                >
                  <Plus size={20} />
                  Agregar Item
                </button>
              </div>

              <button
                onClick={generatePDF}
                disabled={budgetItems.some(i => !i.description || !i.price)}
                className="w-full flex items-center justify-center gap-3 bg-primary-600 text-white py-5 rounded-3xl text-xl font-bold shadow-xl shadow-primary-100 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
              >
                <Download size={24} />
                Descargar PDF
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Edit Profile Modal */}
      {isEditModalOpen && editData && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-[40px] sm:rounded-[40px] p-8 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Editar Perfil</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 bg-gray-100 rounded-full">
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-6">
              {/* Especialidad */}
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                  <Briefcase size={16} /> Especialidad / Título
                </label>
                <input
                  required
                  type="text"
                  placeholder="Ej: Plomero Matriculado"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium"
                  value={editData.specialty}
                  onChange={(e) => setEditData({ ...editData, specialty: e.target.value })}
                />
              </div>

              {/* Servicios (Categorías) */}
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                  <Plus size={16} /> Servicios Ofrecidos
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleTrade(cat.id)}
                      className={`px-4 py-2 rounded-xl border-2 transition-all font-bold text-sm ${editData.trade.includes(cat.id) ? 'bg-primary-600 border-primary-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-500 hover:border-primary-200'}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                  <Phone size={16} /> WhatsApp (Cod. Área + Número)
                </label>
                <input
                  required
                  type="tel"
                  placeholder="Ej: 5493512345678"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium"
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                  <Mail size={16} /> Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="ejemplo@correo.com"
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                />
              </div>

              {/* Descripción */}
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                  <FileText size={16} /> Descripción del Perfil
                </label>
                <textarea
                  required
                  placeholder="Contanos sobre tu experiencia..."
                  className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium min-h-[120px] resize-none"
                  value={editData.description || ''}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
              </div>

              {/* Ubicación */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                    <MapPin size={16} /> Ciudad
                  </label>
                  <div className="relative">
                    <select
                      required
                      className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium appearance-none"
                      value={editData.city}
                      onChange={(e) => setEditData({ ...editData, city: e.target.value, neighborhood: '', customZone: '' })}
                    >
                      {cordobaCities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-400 uppercase flex items-center gap-2">
                    <MapPin size={16} /> {neighborhoods.length > 0 ? 'Barrio' : 'Zona'}
                  </label>
                  <div className="relative">
                    {neighborhoods.length > 0 ? (
                      <>
                        <select
                          required
                          className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium appearance-none"
                          value={editData.neighborhood}
                          onChange={(e) => setEditData({ ...editData, neighborhood: e.target.value })}
                        >
                          <option value="">Seleccionar barrio...</option>
                          {neighborhoods.map(nb => (
                            <option key={nb} value={nb}>{nb}</option>
                          ))}
                          <option value="OTRA">Otra zona / No figura</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </>
                    ) : (
                      <input
                        required
                        type="text"
                        placeholder="Ej: Centro, Norte, etc."
                        className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium"
                        value={editData.customZone}
                        onChange={(e) => setEditData({ ...editData, customZone: e.target.value })}
                      />
                    )}
                  </div>
                </div>
              </div>

              {editData.neighborhood === 'OTRA' && (
                <div className="space-y-2 animate-in fade-in duration-300">
                  <label className="text-sm font-black text-gray-400 uppercase">Especificar Zona</label>
                  <input
                    required
                    type="text"
                    placeholder="Ej: Km 5, Paraje El Sol, etc."
                    className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary-500 outline-none transition-colors font-medium"
                    value={editData.customZone}
                    onChange={(e) => setEditData({ ...editData, customZone: e.target.value })}
                  />
                </div>
              )}

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-4 rounded-2xl font-bold text-gray-500 bg-gray-100 active:scale-95 transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-[2] bg-primary-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary-100 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving && <Loader2 className="animate-spin" size={20} />}
                  {isSaving ? 'Guardando...' : 'Guardar Cambios'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
