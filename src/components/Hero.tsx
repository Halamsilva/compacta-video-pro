import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Smartphone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <Zap className="w-3.5 h-3.5" /> 100% Processamento Local
          </span>
          
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Compacte vídeos <span className="text-blue-500">online grátis</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Reduza o tamanho dos seus vídeos para WhatsApp, Instagram, TikTok, YouTube Shorts e Facebook sem instalar nada. Privacidade total no seu navegador.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#compressor"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/25 active:scale-[0.98]"
            >
              Começar Agora <ArrowRight className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-6 px-6 py-4">
              <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
                <Shield className="w-4 h-4 text-green-500" /> Seguro
              </div>
              <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
                <Smartphone className="w-4 h-4 text-zinc-400" /> Mobile Ready
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
