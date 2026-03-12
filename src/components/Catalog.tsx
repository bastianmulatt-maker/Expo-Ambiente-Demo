import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ASSETS } from '../constants';
import { Filter, ChevronDown, X, MessageCircle } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Sofá Reclinable Mónaco',
    category: 'Sala',
    material: 'Cuero',
    availability: 'Entrega Inmediata',
    price: '$1,850',
    copy: 'Piel italiana cosida a mano para un confort inigualable.',
    image1: ASSETS.photo1,
    image2: ASSETS.photo1b,
  },
  {
    id: 2,
    name: 'Comedor Imperial',
    category: 'Comedor',
    material: 'Mármol',
    availability: 'Fabricación a Medida',
    price: '$3,200',
    copy: 'Mármol veteado de una sola pieza que domina el espacio.',
    image1: ASSETS.photo3,
    image2: ASSETS.photo4,
  },
  {
    id: 3,
    name: 'Cama King Size',
    category: 'Dormitorio',
    material: 'Tela Premium',
    availability: 'Entrega Inmediata',
    price: '$1,450',
    copy: 'El santuario definitivo del descanso con textiles europeos.',
    image1: ASSETS.photo5,
    image2: ASSETS.photo6,
  },
  {
    id: 4,
    name: 'Sillón Decorativo',
    category: 'Sala',
    material: 'Tela Premium',
    availability: 'Entrega Inmediata',
    price: '$650',
    copy: 'Un acento de sofisticación en terciopelo de alta densidad.',
    image1: ASSETS.photo7,
    image2: ASSETS.photo1,
  },
  {
    id: 5,
    name: 'Mesa de Centro',
    category: 'Sala',
    material: 'Mármol',
    availability: 'Entrega Inmediata',
    price: '$850',
    copy: 'Geometría perfecta esculpida en piedra natural.',
    image1: ASSETS.photo4,
    image2: ASSETS.photo3,
  },
  {
    id: 6,
    name: 'Consola de Entrada',
    category: 'Decoración',
    material: 'Madera y Acero',
    availability: 'Fabricación a Medida',
    price: '$920',
    copy: 'La primera impresión perfecta, forjada en acero y roble.',
    image1: ASSETS.photo6,
    image2: ASSETS.photo5,
  },
  {
    id: 7,
    name: 'Silla de Comedor Velvet',
    category: 'Comedor',
    material: 'Tela Premium',
    availability: 'Entrega Inmediata',
    price: '$350',
    copy: 'Ergonomía y lujo táctil para largas sobremesas.',
    image1: ASSETS.photo1b,
    image2: ASSETS.photo7,
  },
  {
    id: 8,
    name: 'Lámpara de Pie',
    category: 'Decoración',
    material: 'Madera y Acero',
    availability: 'Entrega Inmediata',
    price: '$420',
    copy: 'Iluminación escultural que transforma la atmósfera.',
    image1: ASSETS.photo5,
    image2: ASSETS.photo1,
  },
  {
    id: 9,
    name: 'Sofá Modular',
    category: 'Sala',
    material: 'Tela Premium',
    availability: 'Fabricación a Medida',
    price: '$2,100',
    copy: 'Versatilidad absoluta sin comprometer la elegancia.',
    image1: ASSETS.photo7,
    image2: ASSETS.photo4,
  },
  {
    id: 10,
    name: 'Mesa Auxiliar',
    category: 'Sala',
    material: 'Mármol',
    availability: 'Entrega Inmediata',
    price: '$550',
    copy: 'El complemento ideal, minimalista y rotundo.',
    image1: ASSETS.photo3,
    image2: ASSETS.photo6,
  },
  {
    id: 11,
    name: 'Espejo Decorativo',
    category: 'Decoración',
    material: 'Madera y Acero',
    availability: 'Entrega Inmediata',
    price: '$280',
    copy: 'Amplitud y luz enmarcadas en diseño de autor.',
    image1: ASSETS.photo6,
    image2: ASSETS.photo3,
  },
  {
    id: 12,
    name: 'Cama Queen Size',
    category: 'Dormitorio',
    material: 'Cuero',
    availability: 'Fabricación a Medida',
    price: '$1,250',
    copy: 'Líneas puras y cabecero capitoné para sueños de grandeza.',
    image1: ASSETS.photo1,
    image2: ASSETS.photo5,
  }
];

const FILTERS = {
  Estancias: ['Sala', 'Comedor', 'Dormitorio', 'Decoración'],
  Material: ['Cuero', 'Tela Premium', 'Mármol', 'Madera y Acero'],
  Disponibilidad: ['Entrega Inmediata', 'Fabricación a Medida'],
};

export default function Catalog() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({
    Estancias: [],
    Material: [],
    Disponibilidad: [],
  });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileFilterOpen]);

  const toggleFilter = (category: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[category];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => {
    setActiveFilters({ Estancias: [], Material: [], Disponibilidad: [] });
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchEstancia = activeFilters.Estancias.length === 0 || activeFilters.Estancias.includes(product.category);
    const matchMaterial = activeFilters.Material.length === 0 || activeFilters.Material.includes(product.material);
    const matchDisponibilidad = activeFilters.Disponibilidad.length === 0 || activeFilters.Disponibilidad.includes(product.availability);
    return matchEstancia && matchMaterial && matchDisponibilidad;
  });

  const activeFilterCount = Object.values(activeFilters).flat().length;

  const handleQuote = (productName: string) => {
    const message = encodeURIComponent(`Hola, estoy interesado en recibir asesoría y cotizar la pieza exclusiva: ${productName}.`);
    window.open(`https://wa.me/593991234567?text=${message}`, '_blank');
  };

  const FilterContent = () => (
    <>
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs font-medium uppercase tracking-widest text-dark/50">Filtros Activos: {activeFilterCount}</span>
        {activeFilterCount > 0 && (
          <button onClick={clearFilters} className="text-xs text-gold hover:text-dark transition-colors uppercase tracking-wider">
            Limpiar
          </button>
        )}
      </div>
      {Object.entries(FILTERS).map(([category, options]) => (
        <div key={category} className="mb-8 border-b border-black/5 pb-6">
          <h3 className="font-serif text-lg font-medium mb-4 flex items-center justify-between cursor-pointer">
            {category} <ChevronDown size={16} className="text-black/40" />
          </h3>
          <div className="space-y-3">
            {options.map((option) => (
              <label key={option} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={activeFilters[category].includes(option)}
                  onChange={() => toggleFilter(category, option)}
                />
                <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${
                  activeFilters[category].includes(option) ? 'bg-gold border-gold' : 'border-black/20 group-hover:border-gold'
                }`}>
                  {activeFilters[category].includes(option) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={`text-sm transition-colors ${activeFilters[category].includes(option) ? 'text-dark font-medium' : 'text-dark/70 group-hover:text-dark'}`}>
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </>
  );

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-4xl text-dark">Colección Exclusiva</h2>
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-2 text-sm font-medium uppercase tracking-wide border border-black/10 px-4 py-2 rounded-full hover:bg-black/5 transition-colors"
          >
            <Filter size={16} /> Filtros {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-64 shrink-0">
            <div className="sticky top-32">
              <FilterContent />
            </div>
          </aside>

          {/* Product Grid */}
          <motion.div 
            layout
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 will-change-transform"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: (idx % 6) * 0.05 }}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-snow mb-4 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                    {/* Image Swap on Hover */}
                    <img
                      src={product.image1}
                      alt={product.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0 will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      src={product.image2}
                      alt={`${product.name} alternate view`}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105 will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Quick Add Button */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[90%]">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleQuote(product.name); }}
                        className="w-full flex items-center justify-center gap-2 bg-white/95 backdrop-blur-md text-dark px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-dark hover:text-white transition-colors shadow-lg"
                      >
                        <MessageCircle size={16} /> Cotizar Pieza
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-grow justify-between items-start">
                    <div className="mb-3">
                      <h3 className="font-serif text-lg text-dark mb-1 group-hover:text-gold transition-colors">{product.name}</h3>
                      <p className="text-xs text-dark/60 leading-relaxed font-light">{product.copy}</p>
                    </div>
                    <span className="font-medium text-dark mt-auto">{product.price}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredProducts.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-24 text-center flex flex-col items-center justify-center"
              >
                <p className="text-dark/50 text-lg font-serif mb-4">No se encontraron piezas con estas especificaciones.</p>
                <button onClick={clearFilters} className="text-gold uppercase tracking-widest text-sm font-medium hover:text-dark transition-colors">
                  Ver toda la colección
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/5">
                <h2 className="font-serif text-2xl">Filtros</h2>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <FilterContent />
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full mt-8 bg-dark text-white py-4 font-medium uppercase tracking-widest text-sm hover:bg-gold transition-colors"
              >
                Ver {filteredProducts.length} Resultados
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
