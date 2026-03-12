import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ASSETS } from '../constants';
import { X } from 'lucide-react';

const HOTSPOTS = [
  {
    id: 1,
    x: 45, // percentage
    y: 60,
    title: 'Mesa de Comedor',
    material: 'Mármol de Carrara y Acero Inoxidable',
    price: '$2,450',
  },
  {
    id: 2,
    x: 75,
    y: 40,
    title: 'Jarrón Decorativo',
    material: 'Cerámica Artesanal con Baño de Oro',
    price: '$320',
  },
  {
    id: 3,
    x: 20,
    y: 55,
    title: 'Silla Tapizada',
    material: 'Terciopelo Premium y Madera de Nogal',
    price: '$480',
  },
];

export default function ShopTheRoom() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close hotspot when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActiveHotspot(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeSpotData = HOTSPOTS.find(s => s.id === activeHotspot);

  // Smart positioning for desktop tooltips to prevent overflow
  const getTooltipX = (x: number) => {
    if (x < 30) return 'left-0';
    if (x > 70) return 'right-0';
    return 'left-1/2 -translate-x-1/2';
  };

  const getTooltipY = (y: number) => {
    if (y > 70) return 'bottom-full mb-4';
    return 'top-full mt-4';
  };

  return (
    <section className="py-24 bg-snow relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-5xl text-dark mb-4"
        >
          Shop the Room
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-dark/60 font-sans max-w-2xl mx-auto"
        >
          Explora nuestros ambientes diseñados por expertos. Toca los puntos para descubrir cada pieza.
        </motion.p>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] rounded-2xl shadow-2xl"
        >
          {/* Image Wrapper with overflow-hidden to contain the scale effect */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <motion.img
              animate={{ scale: activeHotspot ? 1.05 : 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              src={ASSETS.photo4}
              alt="Expo Ambientes Comedor"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Overlay to make hotspots pop */}
            <div className={`absolute inset-0 bg-black/20 transition-opacity duration-700 ${activeHotspot ? 'opacity-40' : 'opacity-10'}`} />
          </div>

          {/* Hotspots Wrapper (No overflow-hidden so tooltips can break out on desktop) */}
          <div className="absolute inset-0 pointer-events-none">
            {HOTSPOTS.map((spot) => (
              <div
                key={spot.id}
                className="absolute z-10 pointer-events-auto"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                {/* Blinking Dot */}
                <div 
                  className="relative flex items-center justify-center w-10 h-10 -ml-5 -mt-5 cursor-pointer group"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(activeHotspot === spot.id ? null : spot.id);
                  }}
                  onMouseEnter={() => {
                    // Only trigger hover on non-touch devices
                    if (window.matchMedia('(hover: hover)').matches) {
                      setActiveHotspot(spot.id);
                    }
                  }}
                >
                  <span className={`absolute inline-flex h-full w-full rounded-full bg-white transition-opacity duration-300 ${activeHotspot === spot.id ? 'opacity-0' : 'opacity-40 animate-ping'}`} />
                  <span className={`relative inline-flex rounded-full h-3 w-3 bg-white shadow-[0_0_15px_rgba(255,255,255,1)] transition-transform duration-300 ${activeHotspot === spot.id ? 'scale-150' : 'group-hover:scale-150'}`} />
                </div>

                {/* Desktop Tooltip (Hidden on Mobile) */}
                <AnimatePresence>
                  {activeHotspot === spot.id && (
                    <motion.div
                      initial={{ opacity: 0, y: spot.y > 70 ? 15 : -15, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: spot.y > 70 ? 10 : -10, scale: 0.95 }}
                      transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 25 }}
                      className={`hidden md:block absolute ${getTooltipY(spot.y)} ${getTooltipX(spot.x)} w-72 bg-white/95 backdrop-blur-xl p-5 rounded-xl shadow-2xl border border-white/40 pointer-events-auto z-50`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h4 className="font-serif font-medium text-lg text-dark mb-1">{spot.title}</h4>
                      <p className="text-xs text-dark/60 mb-3 font-sans leading-relaxed">{spot.material}</p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-black/5">
                        <span className="font-medium text-sm">{spot.price}</span>
                        <button className="text-xs font-semibold uppercase tracking-wider text-gold hover:text-dark transition-colors">
                          Ver Detalles
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile Bottom Sheet (Hidden on Desktop) */}
      <AnimatePresence>
        {activeSpotData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-end"
            onClick={() => setActiveHotspot(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full bg-white rounded-t-3xl p-6 pb-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-black/10 rounded-full mx-auto mb-6" />
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-serif text-2xl text-dark">{activeSpotData.title}</h4>
                <button onClick={() => setActiveHotspot(null)} className="text-dark/40 hover:text-dark p-1">
                  <X size={20} />
                </button>
              </div>
              <p className="text-sm text-dark/60 mb-6 font-sans leading-relaxed">{activeSpotData.material}</p>
              <div className="flex items-center justify-between pt-4 border-t border-black/5">
                <span className="font-medium text-xl text-dark">{activeSpotData.price}</span>
                <button className="bg-dark text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-gold transition-colors">
                  Ver Detalles
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
