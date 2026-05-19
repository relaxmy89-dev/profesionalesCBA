export interface Professional {
  id: string;
  name: string;
  trade: string | string[];
  specialty: string;
  zone: string;
  phone: string;
  rating: number;
  comments: Comment[];
  photos: string[];
  profileImage?: string;
  dni?: string;
  email?: string;
  description?: string;
  available?: boolean;
  dniPhotos?: string[];
  recommended?: boolean;
  recommendedUntil?: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  rating: number;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: 'plomeria', name: 'Plomería', icon: 'Droplets', color: 'blue' },
  { id: 'electricidad', name: 'Electricidad', icon: 'Zap', color: 'yellow' },
  { id: 'soporte-it', name: 'Soporte IT', icon: 'Monitor', color: 'indigo' },
  { id: 'gas', name: 'Gasista', icon: 'Flame', color: 'orange' },
  { id: 'limpieza', name: 'Limpieza', icon: 'Eraser', color: 'pink' },
  { id: 'pintura', name: 'Pintura', icon: 'Paintbrush', color: 'purple' },
  { id: 'fletes', name: 'Fletes', icon: 'Truck', color: 'emerald' },
  { id: 'cerrajeria', name: 'Cerrajería', icon: 'Key', color: 'amber' },
  { id: 'mecanico', name: 'Mecánico', icon: 'Wrench', color: 'slate' },
  { id: 'aire-acondicionado', name: 'Aire Acond.', icon: 'Snowflake', color: 'cyan' },
  { id: 'lavarropas', name: 'Lavarropas', icon: 'WashingMachine', color: 'sky' },
  { id: 'cortar-pasto', name: 'Cortar Pasto', icon: 'Scissors', color: 'green' },
  { id: 'refrigeracion', name: 'Técnico en Refrigeración', icon: 'Snowflake', color: 'teal' },
  { id: 'electronica', name: 'Técnico en Electrónica', icon: 'Cpu', color: 'red' },
];

export const cordobaNeighborhoods = [
  'Alberdi', 'Alta Córdoba', 'Alto Verde', 'Ampliación San Pablo', 'Argüello', 'Ayacucho', 'Bajo Galán', 'Barrio Jardín', 'Barrio Obrero', 'Bella Vista', 'Cabo Farina', 'Cáceres', 'Centro', 'Cerro de las Rosas', 'Chateau Carreras', 'Colinas de Vélez Sársfield', 'Colón', 'Congreso', 'Crisol Norte', 'Crisol Sud', 'Cupani', 'Don Bosco', 'Ducasse', 'Ejército Argentino', 'El Quebracho', 'Elias Yofre', 'Empalme', 'Escobar', 'General Bustos', 'General Paz', 'General Pueyrredón', 'Guemes', 'Iponá', 'Ituzaingó', 'Jardín', 'Jardín Espinosa', 'José Ignacio Díaz', 'Juniors', 'Las Flores', 'Las Palmas', 'Las Playas', 'Liceo Primera Sección', 'Liceo Segunda Sección', 'Lomas de la Carolina', 'Los Boulevares', 'Los Gigantes', 'Los Naranjos', 'Los Olmos', 'Los Paraísos', 'Los Plátanos', 'Maldonado', 'Marechal', 'Marqués de Sobremonte', 'Mirador', 'Observatorio', 'Ona', 'Palermo Bajo', 'Parque Capital', 'Parque Chacabuco', 'Parque Corema', 'Parque Futura', 'Parque Horizonte', 'Parque Liceo', 'Parque Vélez Sársfield', 'Paso de los Andes', 'Patricios', 'Pueyrredón', 'Quintas de Argüello', 'Quintas de Santa Ana', 'Recreo del Norte', 'Residencial América', 'Residencial San Roque', 'Residencial Vélez Sársfield', 'Rogelio Martínez', 'San Fernando', 'San Martín', 'San Pablo', 'San Salvador', 'San Vicente', 'Santa Isabel', 'Santa Rita', 'Sarmiento', 'Tablada Park', 'Talleres Este', 'Talleres Oeste', 'Tejas del Sur', 'Teniente Benjamín Matienzo', 'Urca', 'Valle Escondido', 'Villa Adela', 'Villa Allende Parque', 'Villa Belgrano', 'Villa Cabrera', 'Villa Centenario', 'Villa Claret', 'Villa Corina', 'Villa El Libertador', 'Villa Esquiú', 'Villa Páez', 'Villa Retiro', 'Villa Rivera Indarte', 'Villa Siburu', 'Villa Urquiza', 'Villa Warcalde', 'Yapeyú', 'Yofre Norte', 'Yofre Sud'
].sort();

export const neighborhoodsByCity: Record<string, string[]> = {
  'Córdoba': cordobaNeighborhoods,
  'Río Cuarto': ['Alberdi', 'Banda Norte', 'Centro', 'Fénix', 'Golf Club', 'Jardín', 'Obrero', 'San Martín', 'Universitario', 'Villa Dalcar', 'Villa San Francisco', 'Abilene', 'Bimaco', 'Cispren', 'General Paz', 'Las Quintas'].sort(),
  'Villa María': ['Centro', 'Almirante Brown', 'Belgrano', 'Carlos Pellegrini', 'General Paz', 'Güemes', 'Justo José de Urquiza', 'La Calera', 'Las Acacias', 'Las Playas', 'Los Olmos', 'Mariano Moreno', 'Palermo', 'Rivadavia', 'Roque Sáenz Peña', 'San Juan Bautista', 'San Justo', 'San Martín', 'Santa Ana', 'Trinitarios'].sort(),
  'Villa Carlos Paz': ['Centro', 'Costanera', 'Santa Rita', 'Sol y Río', 'La Cuesta', 'Villa Domínguez', 'Los Manantiales', 'El Fantasio', 'Playas de Oro', 'Becciú', 'Villa del Lago', 'Solares de las Ensenadas', 'Miguel Muñoz'].sort(),
  'San Francisco': ['Centro', 'Alberdi', 'Belgrano', 'Bouchard', 'Catedral', 'Consolata', 'Cottolengo', 'Hospital', 'Iturraspe', 'Jardín', 'La Milagrosa', 'Maipú', 'Parque', 'Plaza San Francisco', 'Roca', 'San Cayetano', 'San Martín', 'Sarmiento'].sort(),
  'Alta Gracia': ['Centro', 'Arriba', 'El Cañito', 'General Bustos', 'Liniers', 'Pellegrini', 'Sabattini', 'San Martín', 'Santa Teresa de Jesús', 'Villa Oviedo', 'Residencial El Crucero'].sort(),
  'Río Tercero': ['Centro', 'Acosta', 'Belgrano', 'Cabero', 'Castagnino', 'Cerino', 'Escuela', 'Héroes de Malvinas', 'Intendente Ferrero', 'Las Violetas', 'Media Luna', 'Monte Grande', 'Norte', 'Sarmiento'].sort(),
  'Jesús María': ['Centro', '17 de Octubre', 'Bulgheroni', 'Costanera', 'Güemes', 'Italia', 'Latinoamérica', 'Los Nogales', 'Sarmiento'].sort(),
  'Cosquín': ['Centro', 'Alto Mieres', 'Colinas del Condor', 'La Mandinga', 'Quintas de Cosquín', 'San José Obrero', 'Villa Pan de Azúcar'].sort(),
  'La Falda': ['Centro', 'Villa Edén', 'Villa Caprichosa', 'San Jorge', 'Molino de Oro', 'Los Quimbaletes'].sort(),
  'Unquillo': ['Centro', 'Cabana', 'Forchieri', 'Gobernador Pizarro', 'Quebrada Honda', 'San José'].sort(),
  'Mendiolaza': ['Centro', 'El Talar', 'Valle del Sol', 'Lomas de Mendiolaza', 'Sierra Nueva'].sort(),
  'Salsipuedes': ['Centro', 'El Pueblito', 'La Estancita', 'Las Tejas', 'Villa Silvina'].sort(),
  'Villa Nueva': ['Centro', 'Pinar de las Tejas', 'Residencial América', 'Sarmiento', 'Villa del Parque'].sort(),
  'Bell Ville': ['Centro', 'Barrio Jardín', 'Country Club', 'San Vicente', 'Tucumán'].sort(),
  'Marcos Juárez': ['Centro', 'Barrio Sur', 'Barrio Norte', 'San José'].sort(),
  'Arroyito': ['Centro', 'Barrio IPV', 'San Miguel', 'Xanaes'].sort(),
  'Laboulaye': ['Centro', 'Belgrano', 'San Martín', 'Nuevo', 'I.P.V.'].sort(),
  'Morteros': ['Centro', 'Urquiza', 'San Cayetano', 'Jorge Newbery', 'Sucre'].sort(),
  'Las Varillas': ['Centro', 'Central Argentino', 'Mitre', 'Pueyrredón', 'I.P.V.'].sort(),
  'Oncativo': ['Centro', 'General Paz', 'Fátima', 'San Martín'].sort(),
  'Oliva': ['Centro', 'Medalla Milagrosa', 'I.P.V.', 'General Paz'].sort(),
  'Cruz del Eje': ['Centro', 'La Toma', 'San Nicolás', 'El Pantanillo', 'Los Altos'].sort(),
  'Río Segundo': ['Centro', 'I.P.V.', 'San Roque', 'Belgrano'].sort(),
  'Pilar': ['Centro', 'San Cayetano', 'San Martín', 'I.P.V.'].sort(),
  'Malagueño': ['Centro', 'Yocsina', 'San Nicolás', 'La Perla'].sort(),
  'Huinca Renancó': ['Centro', 'Norte', 'Sur', 'I.P.V.'].sort(),
  'Vicuña Mackenna': ['Centro', 'San Vicente', 'Pueyrredón', 'I.P.V.'].sort(),
  'Corral de Bustos': ['Centro', 'I.P.V.', 'Oeste', 'Belgrano'].sort(),
  'Monte Maíz': ['Centro', 'Monterrey', 'Jardín', 'I.P.V.'].sort(),
  'Hernando': ['Centro', 'Belgrano', 'Alberdi', 'I.P.V.'].sort(),
  'General Cabrera': ['Centro', 'Argentino', 'San Martín', 'I.P.V.'].sort(),
  'General Deheza': ['Centro', 'I.P.V.', 'San José', 'Belgrano'].sort(),
  'Mina Clavero': ['Centro', 'Los Cedros', 'San Sebastián', 'Costanera'].sort(),
  'Santa Rosa de Calamuchita': ['Centro', 'Villa Santarelli', 'Las Flores', 'Villa Estrada'].sort(),
  'Villa General Belgrano': ['Centro', 'Cuatro Horizontes', 'La Carmela', 'Villa Cal'].sort(),
  'Embalse': ['Centro', 'El Quebracho', 'Comercial', 'I.P.V.'].sort(),
  'Villa del Rosario': ['Centro', 'San José', 'Norte', 'I.P.V.'].sort(),
  'Monte Cristo': ['Centro', 'Ampliación', 'I.P.V.', 'Belgrano'].sort(),
  'Malvinas Argentinas': ['Centro', 'Primera Sección', 'Segunda Sección', 'Tercera Sección'].sort(),
  'Toledo': ['Centro', 'San Nicolás', 'I.P.V.'].sort(),
  'Rio Ceballos': ['Centro', 'La Quebrada', 'Ñu Porá', 'Pecora', 'Loza'].sort(),
  'Saldan': ['Centro', 'Portón de Piedras', 'San Federico', 'Minetti'].sort(),
  'La Calera': ['Centro', 'Cuesta Colorada', 'Dr. Cocca', 'El Chorrito', 'La Campana', 'Los Prados', 'Rumy', 'Stoecklin'].sort(),
  'Villa Allende': ['Centro', 'Cóndor Alto', 'Cóndor Bajo', 'San Cayetano', 'Terrazas de la Villa', 'Villa Allende Parque', 'Lugones', 'Golf', 'Polinesia'].sort(),
};

export const cordobaCities = [
  'Achiras', 'Adelia María', 'Agua de Oro', 'Alcira Gigena', 'Aldea Santa María', 'Alejandro Roca', 'Alejo Ledesma', 'Alicia', 'Almafuerte', 'Alpa Corral', 'Alta Gracia', 'Alto Alegre', 'Alto de los Quebrachos', 'Altos de Chipión', 'Amboy', 'Ambul', 'Ana Zumarán', 'Anisacate', 'Arroyito', 'Arroyo Algodón', 'Arroyo Cabral', 'Arroyo de los Patos', 'Assunta', 'Atahona', 'Ausonia', 'Avellaneda', 'Ballesteros', 'Ballesteros Sud', 'Balnearia', 'Bañado de Soto', 'Bell Ville', 'Bengolea', 'Benjamín Gould', 'Berrotarán', 'Bialet Massé', 'Bouwer', 'Brinkmann', 'Buchardo', 'Bulnes', 'Cabalango', 'Calchín', 'Calchín Oeste', 'Calmayo', 'Camilo Aldao', 'Caminiaga', 'Cañada de Luque', 'Cañada de Machado', 'Cañada de Río Pinto', 'Cañada del Sauce', 'Canals', 'Candelaria Sud', 'Capilla de la Sagrada Familia', 'Capilla de los Remedios', 'Capilla de Sitón', 'Capilla del Carmen', 'Capilla del Monte', 'Capilla del Rodriguez', 'Capitán General Bernardo O\'Higgins', 'Carnerillo', 'Carrilobo', 'Casa Grande', 'Cavanagh', 'Cerro Colorado', 'Chaján', 'Chalacea', 'Chañar Viejo', 'Chancaní', 'Charbonier', 'Charras', 'Chazón', 'Chilibroste', 'Chucul', 'Chuña', 'Chuña Huasi', 'Ciénaga del Coro', 'Cintra', 'Colazo', 'Colonia Almada', 'Colonia Anita', 'Colonia Barge', 'Colonia Bismarck', 'Colonia Bremen', 'Colonia Caroya', 'Colonia Italiana', 'Colonia Iturraspe', 'Colonia Las Pichanas', 'Colonia Marina', 'Colonia Prosperidad', 'Colonia San Bartolomé', 'Colonia San Pedro', 'Colonia Santa María', 'Colonia Tirolesa', 'Colonia Valtelina', 'Colonia Vicente Agüero', 'Colonia Videla', 'Colonia Vignaud', 'Concepción del Tío', 'Copacabana', 'Córdoba', 'Coronel Baigorria', 'Coronel Moldes', 'Corral de Bustos', 'Corralito', 'Cosquín', 'Costa Sacate', 'Cruz Alta', 'Cruz de Caña', 'Cruz del Eje', 'Cuesta Blanca', 'Dalmacio Vélez Sarsfield', 'Deán Funes', 'Del Campillo', 'Despeñaderos', 'Devoto', 'Diego de Rojas', 'Dique Chico', 'El Arañado', 'El Brete', 'El Chacay', 'El Crispin', 'El Fortín', 'El Manzano', 'El Rastreador', 'El Tío', 'Elena', 'Embalse', 'Escalante', 'Estación General Paz', 'Estación Juárez Celman', 'Estancia de Guadalupe', 'Estancia Vieja', 'Etruria', 'Eufrasio Loza', 'Falda del Carmen', 'Freyre', 'General Baldissera', 'General Cabrera', 'General Deheza', 'General Fotheringham', 'General Levalle', 'General Roca', 'Guanaco Muerto', 'Guasapampa', 'Guatimozín', 'Gutenberg', 'Hernando', 'Huanchilla', 'Huerta Grande', 'Huinca Renancó', 'Idiazábal', 'Impira', 'Inriville', 'Isla Verde', 'Italó', 'James Craik', 'Jesús María', 'Jovita', 'Justiniano Posse', 'La Batea', 'La Calera', 'La Carlota', 'La Carolina', 'La Cautiva', 'La Cesira', 'La Cumbre', 'La Cumbrecita', 'La Falda', 'La Francia', 'La Gilda', 'La Higuera', 'La Laguna', 'La Paisanita', 'La Palestina', 'La Paquita', 'La Para', 'La Paz', 'La Playa', 'La Población', 'La Posta', 'La Puerta', 'La Quinta', 'La Rancherita', 'La Rinconada', 'La Serranita', 'La Tordilla', 'Laborde', 'Laboulaye', 'Laguna Larga', 'Las Acequias', 'Las Albahacas', 'Las Arrias', 'Las Bajadas', 'Las Caleras', 'Las Cañadas', 'Las Gramillas', 'Las Higueras', 'Las Isletillas', 'Las Itati', 'Las Junturas', 'Las Palmas', 'Las Peñas', 'Las Peñas Sud', 'Las Perdices', 'Las Playas', 'Las Rabonas', 'Las Saladas', 'Las Tapias', 'Las Varas', 'Las Varillas', 'Las Vertientes', 'Leguizamón', 'Leones', 'Los Cedros', 'Los Cerrillos', 'Los Chañaritos', 'Los Cisnes', 'Los Cocos', 'Los Cóndores', 'Los Hornillos', 'Los Hoyos', 'Los Mistoles', 'Los Molinos', 'Los Pozos', 'Los Reartes', 'Los Surgentes', 'Los Talares', 'Los Zorros', 'Lozada', 'Luca', 'Lucio V. Mansilla', 'Luyaba', 'Malagueño', 'Malena', 'Malvinas Argentinas', 'Matorrales', 'Mattaldi', 'Mayu Sumaj', 'Media Naranja', 'Melo', 'Mendiolaza', 'Mi Granja', 'Mina Clavero', 'Miramar', 'Morrison', 'Morteros', 'Muslera', 'Nono', 'Obispo Trejo', 'Olaeta', 'Oliva', 'Onagoity', 'Oncativo', 'Ordoñez', 'Pacheco de Melo', 'Pampayasta Norte', 'Pampayasta Sud', 'Panaholma', 'Pascanas', 'Pasco', 'Paso del Durazno', 'Paso Viejo', 'Patagonia', 'Pilar', 'Pincén', 'Piquillín', 'Plaza de Mercedes', 'Plaza Luxardo', 'Porteña', 'Potrero de Garay', 'Pozo del Molle', 'Pozo Nuevo', 'Pueblo Italiano', 'Puesto de Castro', 'Punta del Agua', 'Quebracho Herrado', 'Quilino', 'Rafael García', 'Rayo Cortado', 'Rincón', 'Río Cuarto', 'Río de los Sauces', 'Río Primero', 'Río Segundo', 'Río Tercero', 'Rosales', 'Rosario del Saladillo', 'Salsacate', 'Salsipuedes', 'Sampacho', 'San Agustín', 'San Antonio de Arredondo', 'San Antonio de Litín', 'San Basilio', 'San Carlos Minas', 'San Clemente', 'San Esteban', 'San Francisco', 'San Francisco del Chañar', 'San Ignacio', 'San Javier', 'San Jerónimo', 'San Joaquín', 'San José de la Dormida', 'San José de las Salinas', 'San Lorenzo', 'San Marcos Sierras', 'San Marcos Sud', 'San Pedro', 'San Pedro Norte', 'San Roque', 'San Vicente', 'Santa Catalina', 'Santa Elena', 'Santa Eufemia', 'Santa Maria', 'Santa Rosa de Calamuchita', 'Santa Rosa de Río Primero', 'Santiago Temple', 'Sarmiento', 'Saturnino María Laspiur', 'Sauce Arriba', 'Sebastián Elcano', 'Seeber', 'Segunda Usina', 'Serrano', 'Serrezuela', 'Silvio Pellico', 'Sinsacate', 'Tala Cañada', 'Tala Huasi', 'Talaini', 'Tancacha', 'Tanti', 'Ticino', 'Tinoco', 'Tío Pujio', 'Toledo', 'Toro Pujio', 'Tosquita', 'Tránsito', 'Tuclame', 'Tunas', 'Ucacha', 'Unquillo', 'Valle de Anisacate', 'Valle Hermoso', 'Viamonte', 'Vicuña Mackenna', 'Villa Allende', 'Villa Amancay', 'Villa Ascasubi', 'Villa Candelaria Norte', 'Villa Carlos Paz', 'Villa Ciudad de América', 'Villa Ciudad Parque Los Reartes', 'Villa Concepción del Tío', 'Villa Cura Brochero', 'Villa de Las Rosas', 'Villa de María', 'Villa de Pocho', 'Villa de Soto', 'Villa del Dique', 'Villa del Prado', 'Villa del Rosario', 'Villa del Totoral', 'Villa Dolores', 'Villa El Chacay', 'Villa Elisa', 'Villa Flor Serrana', 'Villa Fontana', 'Villa General Belgrano', 'Villa Giardino', 'Villa Gutierrez', 'Villa Huidobro', 'Villa La Bolsa', 'Villa Los Aromos', 'Villa Los Patos', 'Villa María', 'Villa Nueva', 'Villa Pardo', 'Villa Parque Santa Ana', 'Villa Parque Siquiman', 'Villa Quillinzo', 'Villa Real', 'Villa Rossi', 'Villa Rumipal', 'Villa San Esteban', 'Villa San Isidro', 'Villa San Roque', 'Villa Santa Cruz del Lago', 'Villa Tulumba', 'Villa Valeria', 'Villa Walcalde', 'Villa Yacanto', 'Wenceslao Escalante'
].sort();

// Asegurar que TODAS las ciudades tengan al menos la zona 'Centro'
cordobaCities.forEach((city: string) => {
  if (!neighborhoodsByCity[city]) {
    neighborhoodsByCity[city] = ['Centro'];
  }
});

export const mockProfessionals: Professional[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    trade: 'plomeria',
    specialty: 'Plomero Matriculado',
    zone: 'Alta Córdoba, Córdoba',
    phone: '5493512345678',
    rating: 4.8,
    photos: [
      'https://images.unsplash.com/photo-1581244276823-473766a5a47e?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&auto=format&fit=crop&q=60'
    ],
    comments: [
      { id: 'c1', user: 'María L.', text: 'Excelente servicio, muy puntual y limpio.', rating: 5, date: '2024-05-10' },
      { id: 'c2', user: 'José G.', text: 'Buen trabajo, aunque tardó un poco más de lo pactado.', rating: 4, date: '2024-04-25' }
    ]
  },
  {
    id: '2',
    name: 'Roberto Gómez',
    trade: 'electricidad',
    specialty: 'Electricista Domiciliario',
    zone: 'General Paz, Córdoba',
    phone: '5493519876543',
    rating: 4.9,
    photos: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=60'
    ],
    comments: [
      { id: 'c3', user: 'Carlos M.', text: 'Muy profesional. Resolvió el cortocircuito enseguida.', rating: 5, date: '2024-05-12' }
    ]
  },
  {
    id: '3',
    name: 'Ana García',
    trade: 'soporte-it',
    specialty: 'Reparación de PC y Notebooks',
    zone: 'Cerro de las Rosas, Córdoba',
    phone: '5493511112233',
    rating: 4.7,
    photos: [
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=60'
    ],
    comments: [
      { id: 'c4', user: 'Elena R.', text: 'Me arregló la compu que no prendía. Muy amable.', rating: 5, date: '2024-05-01' }
    ]
  },
  {
    id: '4',
    name: 'Ricardo Martínez',
    trade: 'gas',
    specialty: 'Gasista Matriculado - Instalaciones y Reparaciones',
    zone: 'San Vicente, Córdoba',
    phone: '5493515556677',
    rating: 4.9,
    photos: [
      'https://images.unsplash.com/photo-1585909665970-014692e76953?w=800&auto=format&fit=crop&q=60'
    ],
    comments: [
      { id: 'c5', user: 'Pedro S.', text: 'Excelente atención y muy prolijo con la instalación del calefactor.', rating: 5, date: '2024-05-14' }
    ]
  }
];
