import { createContext, useContext, useState, useEffect } from 'react';
import type { FC, ReactNode } from 'react';
import { mockProfessionals } from '../data/mockData.ts';
import type { Professional, Comment } from '../data/mockData.ts';
import { supabase } from '../lib/supabase.ts';

interface ProfessionalContextType {
  professionals: Professional[];
  loading: boolean;
  addProfessional: (professional: Professional) => Promise<void>;
  updateProfessional: (professional: Professional) => Promise<void>;
  addComment: (proId: string, comment: Omit<Comment, 'id'>) => Promise<void>;
  getProfessionalById: (id: string) => Professional | undefined;
}

const ProfessionalContext = createContext<ProfessionalContextType | undefined>(undefined);

export const ProfessionalProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos desde Supabase o LocalStorage
  const fetchProfessionals = async () => {
    const localData = localStorage.getItem('contactos_profes_db');
    const localPros: Professional[] = localData ? JSON.parse(localData) : [];
    
    // Base inicial: lo que tenemos en LocalStorage + Mocks
    let basePros = [...localPros];
    mockProfessionals.forEach(mock => {
      if (!basePros.find(p => p.id === mock.id)) {
        basePros.push(mock);
      }
    });

    if (!supabase) {
      console.warn('Supabase not configured, using local data only.');
      setProfessionals(basePros);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('professionals')
        .select(`
          *,
          comments (*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        if (data.length > 0) {
          const mappedPros: Professional[] = data.map((pro: any) => {
            // ... (keep existing mapping logic)
            let trades: string[] = [];
            if (Array.isArray(pro.trade)) {
              trades = pro.trade;
            } else if (typeof pro.trade === 'string') {
              try {
                if (pro.trade.startsWith('[') && pro.trade.endsWith(']')) {
                  trades = JSON.parse(pro.trade);
                } else {
                  trades = [pro.trade];
                }
              } catch (e) {
                trades = [pro.trade];
              }
            }

            const proComments = (pro.comments || []).map((c: any) => ({
              id: c.id,
              user: c.user_name,
              text: c.comment_text,
              rating: c.rating,
              date: c.created_at.split('T')[0]
            }));

            let realRating = 0;
            if (proComments.length > 0) {
              const total = proComments.reduce((acc: number, c: any) => acc + c.rating, 0);
              realRating = Number((total / proComments.length).toFixed(1));
            }

            return {
              id: pro.id,
              name: pro.name,
              trade: trades,
              specialty: pro.specialty,
              zone: pro.zone,
              phone: pro.phone,
              rating: realRating,
              email: pro.email,
              available: pro.available !== false,
              recommended: pro.recommended === true,
              recommendedUntil: pro.recommended_until,
              photos: pro.photos || [],
              profileImage: pro.profile_image,
              dni: pro.dni,
              dniPhotos: pro.dni_photos || [],
              comments: proComments
            };
          });

          const today = new Date();
          const checkedPros = mappedPros.map(pro => {
            if (pro.recommended && pro.recommendedUntil) {
              const expiryDate = new Date(pro.recommendedUntil);
              if (today > expiryDate) {
                return { ...pro, recommended: false };
              }
            }
            return pro;
          });

          setProfessionals(checkedPros);
          try {
            localStorage.setItem('contactos_profes_db', JSON.stringify(checkedPros));
          } catch (e) {
            console.warn('LocalStorage quota exceeded, skipping local storage update');
          }
        } else {
          // Si Supabase está configurado pero no tiene datos (lista vacía), 
          // respetamos eso y vaciamos la lista local también.
          setProfessionals([]);
          try {
            localStorage.setItem('contactos_profes_db', JSON.stringify([]));
          } catch (e) {
            console.warn('LocalStorage quota exceeded');
          }
        }
      } else {
        setProfessionals(basePros);
      }
    } catch (err: any) {
      if (err.message === 'Failed to fetch') {
        console.warn('No se pudo conectar con la base de datos (Error de red). Usando datos locales.');
      } else {
        console.error('Error fetching professionals, falling back to local data:', err);
      }
      setProfessionals(basePros);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfessionals();
  }, []);

  const addProfessional = async (newPro: Professional) => {
    // Generar un ID temporal por si Supabase falla o no está configurado
    const proWithId = { ...newPro, id: newPro.id || Date.now().toString() };
    
    // Guardar siempre en local primero para disponibilidad inmediata
    const updatedPros = [proWithId, ...professionals];
    setProfessionals(updatedPros);
    try {
      localStorage.setItem('contactos_profes_db', JSON.stringify(updatedPros));
    } catch (e) {
      console.warn('LocalStorage quota exceeded');
    }

    if (!supabase) return;

    try {
      const { error } = await supabase
        .from('professionals')
        .insert([{
          name: proWithId.name,
          trade: proWithId.trade,
          specialty: proWithId.specialty,
          zone: proWithId.zone,
          phone: proWithId.phone,
          rating: proWithId.rating,
          email: proWithId.email,
          available: proWithId.available ?? true,
          photos: proWithId.photos,
          profile_image: proWithId.profileImage,
          dni: proWithId.dni,
          dni_photos: proWithId.dniPhotos
        }]);

      if (error) throw error;
    } catch (err) {
      console.error('Error adding professional to Supabase:', err);
      // Re-lanzamos el error para que la vista pueda mostrar el mensaje adecuado
      throw err;
    }
  };

  const updateProfessional = async (updatedPro: Professional) => {
    // Actualizar siempre localmente primero
    const updatedPros = professionals.map(p => p.id === updatedPro.id ? updatedPro : p);
    setProfessionals(updatedPros);
    try {
      localStorage.setItem('contactos_profes_db', JSON.stringify(updatedPros));
    } catch (e) {
      console.warn('LocalStorage quota exceeded');
    }

    if (!supabase) return;

    try {
      const { error } = await supabase
        .from('professionals')
        .update({
          name: updatedPro.name,
          trade: updatedPro.trade,
          specialty: updatedPro.specialty,
          zone: updatedPro.zone,
          phone: updatedPro.phone,
          rating: updatedPro.rating,
          email: updatedPro.email,
          available: updatedPro.available,
          recommended: updatedPro.recommended,
          recommended_until: updatedPro.recommendedUntil,
          photos: updatedPro.photos,
          profile_image: updatedPro.profileImage,
          dni: updatedPro.dni,
          dni_photos: updatedPro.dniPhotos
        })
        .eq('id', updatedPro.id);

      if (error) throw error;
      // No hace falta fetchProfessionals() aquí porque ya actualizamos localmente
    } catch (err) {
      console.error('Error updating professional in Supabase, kept in local storage:', err);
      // No relanzamos el error para que la UI local siga funcionando
    }
  };

  const addComment = async (proId: string, comment: Omit<Comment, 'id'>) => {
    // Actualizar siempre localmente primero
    const pro = professionals.find(p => p.id === proId);
    if (pro) {
      const newFullComment: Comment = { ...comment, id: Date.now().toString() };
      const updatedComments = [newFullComment, ...(pro.comments || [])];
      const totalRating = updatedComments.reduce((acc, c) => acc + c.rating, 0);
      const newRating = Number((totalRating / updatedComments.length).toFixed(1));
      
      const updatedPro = { ...pro, comments: updatedComments, rating: newRating };
      const updatedPros = professionals.map(p => p.id === proId ? updatedPro : p);
      
      setProfessionals(updatedPros);
      try {
        localStorage.setItem('contactos_profes_db', JSON.stringify(updatedPros));
      } catch (e) {
        console.warn('LocalStorage quota exceeded');
      }
    }

    // Solo intentar Supabase si el proId es un UUID válido (no un timestamp local)
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(proId);
    
    if (!supabase || !isUuid) return;

    try {
      const { error } = await supabase
        .from('comments')
        .insert([{
          professional_id: proId,
          user_name: comment.user,
          comment_text: comment.text,
          rating: comment.rating
        }]);

      if (error) throw error;
      
      // Recalcular el rating del profesional en Supabase
      const currentPro = professionals.find(p => p.id === proId);
      if (currentPro) {
        const currentComments = currentPro.comments || [];
        const newCommentsCount = currentComments.length + 1;
        const totalRating = currentComments.reduce((acc, c) => acc + c.rating, 0) + comment.rating;
        const newRating = Number((totalRating / newCommentsCount).toFixed(1));
        
        await supabase
          .from('professionals')
          .update({ rating: newRating })
          .eq('id', proId);
      }

      await fetchProfessionals();
    } catch (err) {
      console.error('Error adding comment to Supabase, kept in local storage:', err);
    }
  };

  const getProfessionalById = (id: string) => {
    return professionals.find(p => p.id === id);
  };

  return (
    <ProfessionalContext.Provider value={{ professionals, loading, addProfessional, updateProfessional, addComment, getProfessionalById }}>
      {children}
    </ProfessionalContext.Provider>
  );
};

export const useProfessionals = () => {
  const context = useContext(ProfessionalContext);
  if (context === undefined) {
    throw new Error('useProfessionals debe usarse dentro de un ProfessionalProvider');
  }
  return context;
};
