import { Scissors } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            Compacta Vídeo <span className="text-blue-500">Pro</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#como-funciona" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Como funciona</a>
          <a href="#beneficios" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Benefícios</a>
          <a href="#faq" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">FAQ</a>
        </nav>

        <a 
          href="#compressor"
          className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-full text-sm font-bold border border-zinc-700 transition-all active:scale-95"
        >
          Começar agora
        </a>
      </div>
    </header>
  );
}
