import { Shield, Zap, Sparkles, DownloadCloud } from 'lucide-react';

const benefits = [
  {
    icon: <Shield className="w-8 h-8 text-blue-500" />,
    title: "Privado & Seguro",
    description: "Seus vídeos nunca saem do seu computador. Todo o processamento é feito localmente no navegador."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-blue-500" />,
    title: "100% Grátis",
    description: "Sem limites ocultos, sem assinaturas. Use quanto quiser sem pagar nada por isso."
  },
  {
    icon: <Zap className="w-8 h-8 text-blue-500" />,
    title: "Super Rápido",
    description: "Sem filas de espera para upload ou processamento em servidor. Comece a compactar instantaneamente."
  },
  {
    icon: <DownloadCloud className="w-8 h-8 text-blue-500" />,
    title: "Sem Instalação",
    description: "Funciona direto no Chrome, Safari, Edge ou Firefox. Não precisa baixar nenhum programa ou app."
  }
];

export default function Benefits() {
  return (
    <section className="py-24 bg-black" id="beneficios">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Por que escolher o Pro?</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            A melhor ferramenta de compressão de vídeo moderna, focada em velocidade e privacidade do usuário.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/30 transition-colors group"
            >
              <div className="mb-6 bg-zinc-800 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
