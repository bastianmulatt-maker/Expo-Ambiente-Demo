import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronDown, Search, User, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { ASSETS } from '../constants';

const MEGA_MENU_ITEMS = [
  { title: 'Salas Reclinables', image: ASSETS.photo1 },
  { title: 'Comedores de Mármol', image: ASSETS.photo3 },
  { title: 'Dormitorios', image: ASSETS.photo5 },
  { title: 'Decoración Premium', image: ASSETS.photo6 },
];

const MOBILE_LINKS = ['Colecciones', 'Showrooms', 'Asesoría VIP', 'Mi Cuenta', 'Carrito'];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Interactive States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when any modal/menu is open
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen || isCartOpen || isUserOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen, isSearchOpen, isCartOpen, isUserOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          isScrolled || isMegaMenuOpen || isMobileMenuOpen || isSearchOpen
            ? 'bg-snow/90 backdrop-blur-md shadow-sm py-4 text-dark'
            : 'bg-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="font-serif text-2xl font-bold tracking-wider uppercase relative z-50">
              Expo Ambientes
            </a>
            <nav className="hidden md:flex items-center gap-6">
              <div
                className="relative group"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium tracking-wide hover:opacity-70 transition-opacity uppercase">
                  Colecciones <ChevronDown size={14} />
                </button>
                {/* Invisible hover bridge */}
                <div className="absolute top-full left-0 w-full h-6" />
              </div>
              <a href="#" className="text-sm font-medium tracking-wide hover:opacity-70 transition-opacity uppercase">
                Showrooms
              </a>
              <a href="#" className="text-sm font-medium tracking-wide hover:opacity-70 transition-opacity uppercase">
                Asesoría VIP
              </a>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <button onClick={() => setIsSearchOpen(true)} className="hover:text-gold transition-colors"><Search size={20} /></button>
            <button onClick={() => setIsUserOpen(true)} className="hover:text-gold transition-colors"><User size={20} /></button>
            <button onClick={() => setIsCartOpen(true)} className="hover:text-gold transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

          <button
            className="md:hidden hover:opacity-70 transition-opacity relative z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {isMegaMenuOpen && !isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-[80px] left-0 right-0 z-30 bg-snow/95 backdrop-blur-xl border-t border-black/5 shadow-lg hidden md:block"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <div className="max-w-7xl mx-auto px-6 py-12">
              <div className="grid grid-cols-4 gap-8">
                {MEGA_MENU_ITEMS.map((item, idx) => (
                  <a href="#" key={idx} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-dark group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-snow/95 backdrop-blur-xl flex flex-col items-center justify-center px-6"
          >
            <button onClick={() => setIsSearchOpen(false)} className="absolute top-8 right-8 text-dark/50 hover:text-dark transition-colors">
              <X size={32} strokeWidth={1.5} />
            </button>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-3xl relative"
            >
              <Search size={32} className="absolute left-0 top-1/2 -translate-y-1/2 text-dark/30" strokeWidth={1.5} />
              <input 
                type="text" 
                placeholder="Buscar piezas exclusivas..." 
                className="w-full bg-transparent border-b-2 border-dark/10 py-6 pl-12 pr-4 text-3xl md:text-5xl font-serif text-dark placeholder:text-dark/20 focus:outline-none focus:border-gold transition-colors"
                autoFocus
              />
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="mt-8 text-dark/40 font-sans uppercase tracking-widest text-sm"
            >
              Sugerencias: Sofá Mónaco, Comedor Imperial, Terciopelo
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end"
            onClick={() => setIsCartOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-black/5 flex items-center justify-between">
                <h2 className="font-serif text-2xl text-dark">Tu Selección</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <ShoppingBag size={48} strokeWidth={1} className="text-dark/20 mb-4" />
                <p className="text-dark/60 font-sans mb-6">Aún no has seleccionado ninguna pieza para cotizar.</p>
                <button onClick={() => setIsCartOpen(false)} className="px-8 py-3 bg-dark text-white text-sm uppercase tracking-widest font-medium hover:bg-gold transition-colors">
                  Explorar Colección
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User / Account Modal */}
      <AnimatePresence>
        {isUserOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsUserOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <h2 className="font-serif text-3xl text-dark">Acceso VIP</h2>
                  <button onClick={() => setIsUserOpen(false)} className="text-dark/40 hover:text-dark transition-colors">
                    <X size={24} />
                  </button>
                </div>
                <div className="space-y-4 mb-8">
                  <input type="email" placeholder="Correo Electrónico" className="w-full px-4 py-3 bg-snow border border-black/10 rounded-sm focus:outline-none focus:border-gold transition-colors" />
                  <input type="password" placeholder="Contraseña" className="w-full px-4 py-3 bg-snow border border-black/10 rounded-sm focus:outline-none focus:border-gold transition-colors" />
                </div>
                <button className="w-full bg-dark text-white py-4 font-medium uppercase tracking-widest text-sm hover:bg-gold transition-colors flex items-center justify-center gap-2">
                  Ingresar <ArrowRight size={16} />
                </button>
                <p className="text-center mt-6 text-sm text-dark/60">
                  ¿No tienes cuenta? <a href="#" className="text-gold hover:underline">Solicitar acceso</a>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-snow pt-32 px-6 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-8 text-3xl font-serif text-dark">
              {MOBILE_LINKS.map((link, idx) => (
                <motion.div
                  key={link}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: 0.1 + idx * 0.1, duration: 0.4, ease: 'easeOut' }}
                >
                  <a href="#" className="hover:text-gold transition-colors block" onClick={() => setIsMobileMenuOpen(false)}>
                    {link}
                  </a>
                </motion.div>
              ))}
            </nav>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-auto pb-12"
            >
              <p className="text-sm text-dark/50 uppercase tracking-widest">Expo Ambientes 2026</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
