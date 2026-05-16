import React, { ReactNode } from 'react';
import { Scissors, Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white">
                Compacta Vídeo <span className="text-blue-500">Pro</span>
              </span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-6">
              A ferramenta de compressão de vídeo mais segura e rápida do mercado, rodando 100% no seu navegador.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Twitter className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Github className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Mail className="w-5 h-5" />} href="#" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Ferramenta</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#compressor" className="hover:text-blue-500 transition-colors">Compactador</a></li>
              <li><a href="#beneficios" className="hover:text-white transition-colors">Vantagens</a></li>
              <li><a href="#como-funciona" className="hover:text-white transition-colors">Segurança</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Compacta Vídeo Pro. Feito com ❤️ e privacidade.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-zinc-600 text-xs uppercase tracking-widest font-bold">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Status: Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, href }: { icon: ReactNode, href: string }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-500 transition-all"
    >
      {icon}
    </a>
  );
}
