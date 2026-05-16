import { Plus } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/utils';

const faqs = [
  {
    question: "O Compacta Vídeo Pro é realmente seguro?",
    answer: "Sim! Diferente de outros sites, nós não enviamos seu vídeo para um servidor. Usamos uma tecnologia chamada WebAssembly que permite rodar o código de compressão direto no seu navegador. Seu arquivo nunca sai do seu dispositivo."
  },
  {
    question: "Quais formatos de vídeo são aceitos?",
    answer: "Atualmente aceitamos MP4, MOV e WEBM. Estes são os formatos mais comuns usados em smartphones e redes sociais."
  },
  {
    question: "Quanto tempo demora para compactar?",
    answer: "O tempo depende do tamanho do vídeo original, da qualidade escolhida e do poder de processamento do seu computador ou celular. Por ser um processo local, tende a ser bem rápido."
  },
  {
    question: "Existe limite de tamanho de arquivo?",
    answer: "Não impomos limites rígidos, mas como o processamento é feito na memória do navegador, vídeos extremamente grandes (vários GBs) podem fazer a aba travar dependendo da sua memória RAM."
  },
  {
    question: "A qualidade do vídeo é afetada?",
    answer: "Qualquer compressão envolve perda de dados. No entanto, nossas opções 'Alta Qualidade' e 'Equilibrado' usam algoritmos inteligentes que reduzem o arquivo mantendo uma qualidade visual excelente."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-zinc-950" id="faq">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          <p className="text-zinc-500">
            Tudo o que você precisa saber sobre o Compacta Vídeo Pro.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
      >
        <span className="font-bold text-white">{question}</span>
        <Plus className={cn("w-5 h-5 text-zinc-500 transition-transform", isOpen && "rotate-45")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-6 pt-0 text-zinc-400 text-sm leading-relaxed border-t border-zinc-800/50">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
