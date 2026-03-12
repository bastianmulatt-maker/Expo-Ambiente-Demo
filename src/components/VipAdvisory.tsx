import { motion } from 'motion/react';
import { ASSETS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const FEATURES = [
  {
    title: 'Materiales Nobles',
    description: 'Seleccionamos maderas exóticas, mármoles importados y cueros italianos de la más alta pureza para garantizar una durabilidad que trasciende generaciones.',
  },
  {
    title: 'Diseño Atemporal',
    description: 'Nuestras piezas no siguen tendencias efímeras. Creamos iconos de estilo que mantienen su vigencia, elegancia y valor estético a lo largo del tiempo.',
  },
  {
    title: 'Manufactura Experta',
    description: 'Cada costura, ensamble y acabado es realizado por artesanos maestros, fusionando técnicas tradicionales con precisión tecnológica.',
  },
];

export default function VipAdvisory() {
  return (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-gold mb-6">El Arte de la Excelencia</h2>
            <p className="text-lg text-white/70 font-sans font-light leading-relaxed mb-10">
              En Expo Ambientes no vendemos muebles; curamos espacios. Entendemos que tu hogar es el reflejo de tus logros y tu visión del mundo. Por eso, nuestra asesoría VIP está diseñada para materializar la perfección.
            </p>

            <div className="space-y-8 mb-12">
              {FEATURES.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle2 className="text-gold shrink-0 mt-1" size={24} strokeWidth={1.5} />
                  <div>
                    <h3 className="font-serif text-xl mb-2 tracking-wide">{feature.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed font-light">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="px-8 py-4 bg-gold text-dark font-medium tracking-widest uppercase text-sm hover:bg-white transition-colors duration-300">
              Solicitar Asesoría Privada
            </button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src={ASSETS.photo5} 
              alt="Asesoría VIP Expo Ambientes" 
              className="w-full h-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10">
              <div className="w-16 h-[1px] bg-gold mb-6" />
              <p className="font-serif text-2xl text-white italic">
                "La verdadera elegancia no consiste en llamar la atención, sino en ser recordado."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
