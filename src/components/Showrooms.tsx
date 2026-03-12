import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ASSETS } from '../constants';
import { X } from 'lucide-react';

const SHOWROOM_IMAGES = [
  { id: 1, src: ASSETS.photo1, alt: 'Showroom Esmeraldas', aspect: 'aspect-[3/4]' },
  { id: 2, src: ASSETS.photo3, alt: 'Showroom Santo Domingo', aspect: 'aspect-square' },
  { id: 3, src: ASSETS.photo4, alt: 'Detalle Comedor', aspect: 'aspect-[4/3]' },
  { id: 4, src: ASSETS.photo5, alt: 'Dormitorio Principal', aspect: 'aspect-[3/4]' },
  { id: 5, src: ASSETS.photo6, alt: 'Decoración', aspect: 'aspect-square' },
  { id: 6, src: ASSETS.photo7, alt: 'Sala de Estar', aspect: 'aspect-[4/3]' },
];

export default function Showrooms() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-24 bg-snow relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-6">Nuestros Showrooms</h2>
          <p className="text-lg text-dark/70 font-sans font-light leading-relaxed">
            Visita la experiencia <span className="font-medium text-gold">Expo Ambientes</span> en Esmeraldas y Santo Domingo.
            Descubre en persona la calidad y el diseño que transformarán tu hogar.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {SHOWROOM_IMAGES.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.15, ease: 'easeOut' }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid ${img.aspect} shadow-sm hover:shadow-2xl transition-shadow duration-500`}
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8">
                <span className="text-white font-serif text-lg tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Ver Detalles
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white hover:rotate-90 transition-all duration-300 z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={36} strokeWidth={1.5} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              src={selectedImage}
              alt="Showroom Ampliado"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
