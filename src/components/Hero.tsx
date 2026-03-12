import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ASSETS } from '../constants';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center bg-dark">
      {/* Background Video/Animation with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 origin-top"
        style={{ y: backgroundY }}
      >
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          src={ASSETS.heroAnimation}
          alt="Expo Ambientes Luxury Showroom"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.5)' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      </motion.div>

      {/* Content with Parallax */}
      <motion.div 
        className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center mt-20"
        style={{ y: textY, opacity }}
      >
        <div className="overflow-hidden mb-6">
          <motion.h1 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] tracking-tight"
          >
            Redefiniendo la Elegancia <br className="hidden md:block" />
            <span className="italic font-light text-white/90">en tu Espacio.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
          className="text-base md:text-xl text-white/80 font-sans max-w-2xl mb-12 font-light tracking-wide"
        >
          Descubre la nueva colección 2026. Muebles de alta gama diseñados para transformar tu hogar en una obra de arte.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <button className="relative overflow-hidden group px-8 py-4 bg-white text-dark font-medium tracking-wide rounded-sm w-full sm:w-auto uppercase text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Explorar Colección 2026</span>
            <div className="absolute inset-0 h-full w-full bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[0.16,1,0.3,1]" />
          </button>
          <button className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium tracking-wide hover:bg-white/10 hover:border-white transition-all duration-300 rounded-sm w-full sm:w-auto uppercase text-sm backdrop-blur-md">
            Agendar Asesoría VIP
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase font-medium">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 overflow-hidden relative">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
