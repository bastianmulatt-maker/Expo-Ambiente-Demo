import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-wider uppercase mb-6 text-gold">
            Expo Ambientes
          </h2>
          <p className="text-white/50 text-sm leading-relaxed font-light mb-8">
            Redefiniendo la elegancia en tu espacio. Muebles de lujo, diseño exclusivo y calidad inigualable para hogares excepcionales.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-serif text-lg tracking-widest uppercase mb-6">Colecciones</h3>
          <ul className="space-y-4 text-sm text-white/50 font-light">
            <li><a href="#" className="hover:text-gold transition-colors">Salas Reclinables</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Comedores de Mármol</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Dormitorios Premium</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Decoración Exclusiva</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Nuevos Ingresos 2026</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-serif text-lg tracking-widest uppercase mb-6">Soporte</h3>
          <ul className="space-y-4 text-sm text-white/50 font-light">
            <li><a href="#" className="hover:text-gold transition-colors">Asesoría VIP</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Crédito Directo</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Garantía y Devoluciones</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Preguntas Frecuentes</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Términos y Condiciones</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-lg tracking-widest uppercase mb-6">Contacto</h3>
          <ul className="space-y-6 text-sm text-white/50 font-light">
            <li className="flex items-start gap-4">
              <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
              <span>Av. Principal 123, Zona Exclusiva, Esmeraldas, Ecuador.</span>
            </li>
            <li className="flex items-start gap-4">
              <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
              <span>Centro Comercial Plaza, Local 45, Santo Domingo, Ecuador.</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={20} className="text-gold shrink-0" />
              <span>+593 99 123 4567</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} className="text-gold shrink-0" />
              <span>contacto@expoambientes.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 font-light">
        <p>&copy; {new Date().getFullYear()} Expo Ambientes. Todos los derechos reservados.</p>
        <p className="mt-4 md:mt-0">Diseñado para la excelencia.</p>
      </div>
    </footer>
  );
}
