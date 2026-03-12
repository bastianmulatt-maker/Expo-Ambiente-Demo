import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppCTA() {
  const message = encodeURIComponent('Hola, me gustaría recibir asesoría VIP en línea para cotizar muebles exclusivos.');
  const whatsappUrl = `https://wa.me/593991234567?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 group flex items-center"
      aria-label="Asesoría VIP por WhatsApp"
    >
      {/* Expanding Text Pill */}
      <div className="absolute right-14 bg-white text-dark text-sm font-medium px-4 py-2 rounded-l-full rounded-r-none shadow-xl opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-black/5">
        Asesoría VIP en línea
      </div>

      {/* Main Button */}
      <div className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/30 group-hover:shadow-[#25D366]/50 transition-all duration-300 group-hover:scale-110 relative z-10">
        <MessageCircle size={28} strokeWidth={2} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
        </span>
      </div>
    </motion.a>
  );
}
