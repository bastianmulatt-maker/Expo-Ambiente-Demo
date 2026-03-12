import { motion } from 'motion/react';
import { Ruler, CreditCard, ShieldCheck, Truck } from 'lucide-react';

const FACILITIES = [
  {
    icon: <Ruler size={32} strokeWidth={1.5} />,
    title: 'Asesoría Personalizada',
    description: 'Medimos y diseñamos a la medida de tu espacio.',
  },
  {
    icon: <CreditCard size={32} strokeWidth={1.5} />,
    title: 'Crédito Directo',
    description: 'Renueva hoy. Consulta nuestros planes de financiamiento directo y seguro.',
  },
  {
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    title: 'Garantía Extendida',
    description: 'Calidad respaldada en cada pieza de nuestra colección.',
  },
  {
    icon: <Truck size={32} strokeWidth={1.5} />,
    title: 'Entrega Premium',
    description: 'Instalación profesional en la comodidad de tu hogar.',
  },
];

export default function Facilities() {
  return (
    <section className="py-24 bg-dark text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-gold mb-4">Experiencia Expo Ambientes</h2>
          <p className="text-white/60 font-sans max-w-2xl mx-auto font-light">
            Más que muebles, ofrecemos soluciones integrales para transformar tu estilo de vida con la mayor comodidad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {FACILITIES.map((facility, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -10 }}
              className="flex flex-col items-center text-center group p-6 rounded-2xl hover:bg-white/5 transition-colors duration-500"
            >
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-6 text-gold group-hover:bg-gold group-hover:text-dark group-hover:border-gold transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] group-hover:scale-110">
                {facility.icon}
              </div>
              <h3 className="font-serif text-xl mb-3 tracking-wide group-hover:text-gold transition-colors duration-300">{facility.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light group-hover:text-white/70 transition-colors duration-300">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
