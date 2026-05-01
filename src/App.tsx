/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  BookOpen, 
  Headphones, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Waves, 
  Navigation,
  ShieldCheck,
  Heart,
  Clock,
  Play,
  Pause,
  Volume2,
  Eye,
  X,
  FileText,
  Video
} from "lucide-react";

const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-16 md:py-24 px-6 md:px-12 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

const Button = ({ children, className = "", primary = true, onClick }: { children: React.ReactNode; className?: string; primary?: boolean; onClick?: () => void }) => (
  <motion.button
    whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`px-8 py-5 rounded-xl font-bold text-sm tracking-[2px] uppercase transition-all shadow-xl hover:shadow-2xl flex items-center justify-center text-center ${
      primary 
        ? "bg-brand-gold text-brand-blue hover:shadow-brand-gold/30" 
        : "bg-transparent border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-blue"
    } ${className}`}
  >
    {children}
  </motion.button>
);

export default function App() {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isPreviewingPDF, setIsPreviewingPDF] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-brand-accent selection:bg-brand-gold selection:text-white">
      {/* 1. Hero Section */}
      <section className="relative min-h-screen md:min-h-[90vh] flex items-center bg-brand-blue text-white overflow-visible">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-gold/10 to-transparent opacity-50 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center relative z-10 w-full pt-16 pb-12 md:py-16">
          <div className="flex flex-col items-center space-y-4 md:space-y-6 w-full leading-normal">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl mx-auto px-2"
            >
              <h3 className="text-slate-400 font-bold tracking-[3px] uppercase text-[10px] md:text-xs mb-3 block opacity-80">
                PORQUE A ALMA NÃO FOI FEITA PARA NAUFRAGAR
              </h3>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[110px] font-black leading-[1] md:leading-[0.85] tracking-tighter text-brand-gold mb-4 drop-shadow-[0_10px_40px_rgba(197,160,89,0.3)]">
                VENCENDO AS <br className="hidden md:block" /> TEMPESTADES
              </h1>
              <h2 className="text-xl md:text-3xl lg:text-4xl font-light text-slate-100 max-w-4xl mx-auto leading-tight italic mb-2">
                Acorde todos os dias com a <span className="text-brand-gold underline decoration-brand-gold/30">paz</span> que as circunstâncias não podem tirar.
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 mt-0 relative -top-4"
            >
              <div className="md:w-1/2">
                <img 
                  src="/02-mockup-combo-mobile.png" 
                  alt="Mockup Vencendo as Tempestades" 
                  className="w-full max-w-[280px] md:max-w-none h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="md:w-1/2 text-left space-y-4 md:space-y-6">
                <p className="text-xl md:text-3xl text-slate-200 font-medium leading-[1.3]">
                  Esta é uma jornada de 60 dias de direção espiritual e oração para clareza e para renovar as forças e fortalecer a fé.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-brand-gold">
                    <BookOpen className="w-6 h-6 shrink-0" />
                    <span className="text-lg md:text-xl font-bold">Guia Digital de 60 Dias (PDF)</span>
                  </div>
                  <div className="flex items-center gap-4 text-brand-gold">
                    <Headphones className="w-6 h-6 shrink-0" />
                    <span className="text-lg md:text-xl font-bold">60 Ministrações e Orações em Áudio</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. Content Anticipation / Samples */}
      <Section className="bg-brand-blue/5 border-t border-b border-brand-gold/10">
        <div className="bg-white rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center shadow-2xl border border-slate-100">
          <div className="md:w-1/2 text-left">
            <div className="bg-brand-gold/10 p-4 rounded-full w-fit mb-6">
              <Eye className="w-8 h-8 text-brand-gold" />
            </div>
            <h2 className="text-3xl font-black text-brand-blue mb-6 tracking-tight">Amostra do Material Exclusivo</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6 font-medium">
              Conheça uma parte real do material preparado. Ouça um dos áudios e veja uma das leituras. Esta é a experiência vivida durante os 60 dias.
            </p>
            <div className="space-y-4">
              {[
                "Direção espiritual para momentos de confusão",
                "Aplicações diárias para encontrar serenidade",
                "Orações guiadas para momentos de pressão e medo"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-brand-gold/20 p-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                  </div>
                  <span className="text-slate-600 font-bold italic">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-1/2 flex flex-col gap-8 w-full">
            {/* Audio Sample */}
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-gold rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
              
              <div className="relative z-10 bg-white p-6 rounded-lg shadow-xl flex flex-col gap-4">
                <div className="flex items-center gap-6">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleAudio}
                    className="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center text-brand-blue shadow-lg hover:shadow-brand-gold/20 transition-all"
                  >
                    {isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
                  </motion.button>
                  
                  <div>
                    <div className="text-[10px] font-bold text-brand-gold mb-1 tracking-widest uppercase">Ouça a oração do Dia 14</div>
                    <div className="text-brand-blue font-bold text-lg">Descanso em Meio à Tempestade</div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs mt-1">
                      <Volume2 className="w-3 h-3" /> 
                      <span>Ouça uma oração diária</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Waveform / Progress */}
                <div className="flex items-end gap-[3px] h-8 px-2 overflow-hidden">
                  {[...Array(20)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={isPlaying ? {
                        height: [8, Math.random() * 24 + 8, 8]
                      } : { height: 8 }}
                      transition={{ 
                        duration: 0.5 + Math.random(), 
                        repeat: Infinity,
                        ease: "easeInOut" 
                      }}
                      className="w-full bg-slate-100 rounded-full"
                      style={{ backgroundColor: isPlaying ? 'var(--color-brand-gold)' : '#e2e8f0', opacity: 0.6 }}
                    />
                  ))}
                </div>

                <audio 
                  ref={audioRef} 
                  src="/audio_d14_amostra.mp3" 
                  onEnded={() => setIsPlaying(false)}
                />
              </div>
            </div>

            {/* PDF Sample Card */}
            <div className="relative group">
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => setIsPreviewingPDF(true)}
                className="relative z-10 bg-white p-6 rounded-lg shadow-xl flex items-center gap-6 cursor-pointer border border-slate-50"
              >
                <div className="w-14 h-14 bg-brand-blue rounded-lg flex items-center justify-center text-brand-gold shadow-lg">
                  <FileText className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-brand-gold mb-1 tracking-widest uppercase">Leia o estudo do Dia 06</div>
                  <div className="text-brand-blue font-bold text-lg">Discernimento nas Transições</div>
                  <div className="flex items-center gap-1 text-slate-400 text-xs mt-1 font-medium">
                    <Eye className="w-3 h-3" /> Clique para ver uma prévia
                  </div>
                </div>
                <div className="bg-brand-gold/10 p-2 rounded-full group-hover:bg-brand-gold group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            </div>
            
            <p className="text-center text-slate-500 font-medium mt-8 italic">
              Uma caminhada profunda de fé e renovação espiritual.
            </p>
            
            <div className="flex justify-center mt-10">
              <Button onClick={() => window.open('https://pay.wiapy.com/nI5yZfdE5p', '_blank')} className="w-full md:w-auto px-12 py-6 text-xl shadow-[0_20px_40px_-10px_rgba(197,160,89,0.4)]">
                Garantir Acesso Agora <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* PDF Preview Modal */}
        {isPreviewingPDF && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setIsPreviewingPDF(false)}
              className="absolute inset-0 bg-brand-blue/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative z-10 bg-white w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-2xl shadow-2xl p-8 md:p-12"
            >
              <button 
                onClick={() => setIsPreviewingPDF(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-brand-gold hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="max-w-prose mx-auto">
                <span className="text-brand-gold font-bold uppercase tracking-[2px] text-xs mb-4 block">Dia 06 • Amostra do Guia</span>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-blue mb-8">Discernimento nas Transições</h3>
                
                <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
                  <div className="aspect-[3/4] w-full bg-slate-100 rounded-lg flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 mb-8">
                     <FileText className="w-16 h-16 mb-4 opacity-20" />
                     <p className="text-sm font-medium">Visualização do PDF</p>
                     <a 
                       href="/discernimento_nas_transicoes.pdf" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="mt-4 bg-brand-blue text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-brand-blue/90"
                     >
                       Abrir PDF Completo (Amostra)
                     </a>
                  </div>

                  <p className="italic font-serif text-brand-blue border-l-4 border-brand-gold pl-6 py-2">
                    "E não vos conformeis com este século, mas transformai-vos pela renovação da vossa mente..." — Romanos 12:2
                  </p>
                  
                  <p>
                    O discernimento não é apenas saber a diferença entre o certo e o errado, mas saber a diferença entre o que é bom e o que é o melhor de Deus para esta nova fase.
                  </p>
                  
                  <p>
                    A âncora não é jogada no fundo do mar, mas no alto do Céu. Nossa esperança não é um desejo positivo, é uma Pessoa: Jesus Cristo.
                  </p>
                  
                  <div className="bg-brand-accent p-6 rounded-xl space-y-4">
                    <h4 className="font-bold text-brand-blue flex items-center gap-2">
                      <Heart className="w-5 h-5 text-brand-gold" /> Reflexão Prática
                    </h4>
                    <p className="text-sm">
                      Hoje, identifique qual "onda" tem tentado te desestabilizar. Escreva essa preocupação em um papel e declare: "Minha alma está ancorada em Cristo, e Ele é maior do que este medo."
                    </p>
                  </div>

                  <p className="text-center font-bold text-brand-blue pt-8">
                    Uma pequena semente de tudo o que espera por quem fizer esta jornada.
                  </p>
                  <div className="flex justify-center">
                    <Button onClick={() => {setIsPreviewingPDF(false); window.scrollTo({behavior: 'smooth', top: document.body.scrollHeight})}}>
                      Garantir Acesso ao Guia
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </Section>

      {/* 6. About the Author - Skip "Everything you need" section */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
          <div className="w-full md:w-1/3">
            <div className="relative max-w-sm mx-auto">
              <div className="absolute inset-0 bg-brand-gold rounded-3xl rotate-3" />
              <img 
                src="/Pr.Djeone_Martins.png" 
                alt="Pr. Djeone Martins" 
                className="relative z-10 w-full h-auto rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/pastor/600/800";
                }}
              />
            </div>
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h2 className="text-brand-gold font-black text-xs uppercase tracking-[3px] mb-4">Quem sou eu</h2>
            <h3 className="text-3xl md:text-5xl font-black text-brand-blue mb-6 tracking-tight">Pr. Djeone Martins</h3>
            <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
              <p>
                Cristão há 20 anos e missionário desde os 18, servi em diversos países e regiões do Brasil cuidando de vidas e ensinando a Palavra. Atualmente, pastoreio a Igreja O Brasil para Cristo em Mairiporã e lidero a plantação de uma nova igreja em Piracaia-SP.
              </p>
              <p>
                Casado há 10 anos, dedico minha vida a fortalecer o Corpo de Cristo, formando líderes e ajudando cada cristão a amadurecer em seu chamado ministerial.
              </p>
              <p className="pt-4 border-t border-slate-100 font-bold italic text-brand-blue">
                O "Vencendo as Tempestades" nasce dessa caminhada: da convicção de que ninguém precisa enfrentar sozinho os ventos mais difíceis da vida.
              </p>
            </div>
          </div>
        </div>
      </Section>







      {/* 8. Offer Section - 3 Tiers */}
      <Section id="pricing" className="bg-[#071224] text-white text-center pb-32">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="max-w-6xl mx-auto px-4"
        >
          <div className="mb-12 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              animate={{ 
                boxShadow: ["0 0 0px rgba(197,160,89,0)", "0 0 20px rgba(197,160,89,0.3)", "0 0 0px rgba(197,160,89,0)"]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-brand-gold text-brand-blue px-8 py-3 rounded-full font-black text-xs md:text-sm tracking-[2px] uppercase flex items-center gap-3 shadow-lg"
            >
              <Clock className="w-4 h-4 animate-pulse" />
              <span>Promoção de lançamento • Válida Hoje</span>
            </motion.div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Comece sua jornada rumo à terra firme hoje.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Plano Leitura */}
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col items-center">
              <BookOpen className="w-10 h-10 text-slate-400 mb-6" />
              <h3 className="text-2xl font-bold mb-2">Plano Guia PDF</h3>
              <p className="text-slate-400 text-sm mb-6">Focado no estudo individual</p>
              <img src="/03-mockup-pdf.png" alt="Mockup PDF" className="w-full h-auto rounded-xl mb-6 shadow-lg" referrerPolicy="no-referrer" />
              <div className="text-3xl font-black text-white mb-6">R$ 19,90</div>
              <ul className="text-left space-y-4 mb-8 w-full border-t border-white/10 pt-8">
                {["Ebook Digital Completo (PDF)", "Guia estruturado de 60 dias", "Estudos e devocionais bíblicos", "Acesso vitalício"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button onClick={() => window.open('https://pay.wiapy.com/2JnTVlmnuR', '_blank')} primary={false} className="w-full">Quero o PDF</Button>
            </div>

            {/* COMBO COMPLETO - FEATURED */}
            <div className="bg-white rounded-3xl p-8 border-4 border-brand-gold flex flex-col items-center relative transform md:scale-105 shadow-[0_40px_80px_-15px_rgba(197,160,89,0.3)]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-blue text-[10px] font-black uppercase px-6 py-1.5 rounded-full tracking-widest whitespace-nowrap">
                PORTO SEGURO (MELHOR ESCOLHA)
              </div>
              <div className="bg-brand-gold/10 p-4 rounded-full mb-6">
                <Navigation className="w-10 h-10 text-brand-gold" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-brand-blue">Combo Completo</h3>
              <p className="text-slate-500 text-sm mb-4">A experiência imersiva total</p>
              <img src="/02-mockup-combo-mobile.png" alt="Mockup Combo" className="w-full h-auto rounded-xl mb-6 shadow-lg" referrerPolicy="no-referrer" />
              <div className="text-center mb-6">
                <div className="text-slate-400 line-through text-lg">R$ 59,90</div>
                <div className="text-6xl font-black text-brand-blue">R$ 29,90</div>
              </div>
              <ul className="text-left space-y-4 mb-8 w-full border-t border-slate-100 pt-8">
                {["Ebook Completo (PDF)", "60 Áudios do Pr. Djeone", "Ministrações e Orações diárias", "Acesso ao canal no Telegram", "Canal no WhatsApp: ministrações e orações diárias"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
              <Button onClick={() => window.open('https://pay.wiapy.com/nI5yZfdE5p', '_blank')} className="w-full text-base py-6">Garantir Combo Completo</Button>
            </div>

            {/* Plano Áudios */}
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 flex flex-col items-center">
              <Headphones className="w-10 h-10 text-slate-400 mb-6" />
              <h3 className="text-2xl font-bold mb-2">Plano Ministrações</h3>
              <p className="text-slate-400 text-sm mb-6">Acompanhamento diário em áudio</p>
              <img src="/04-mockup-audios.png" alt="Mockup Áudios" className="w-full h-auto rounded-xl mb-6 shadow-lg" referrerPolicy="no-referrer" />
              <div className="text-3xl font-black text-white mb-6">R$ 19,90</div>
              <ul className="text-left space-y-4 mb-8 w-full border-t border-white/10 pt-8">
                {["60 Áudios Exclusivos", "Ministração + Oração diária", "Canal exclusivo no Telegram", "Acesso prático pelo celular"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button onClick={() => window.open('https://pay.wiapy.com/FOY2KCIE2F', '_blank')} primary={false} className="w-full">Quero os Áudios</Button>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* 8. Guarantee Section */}
      <Section className="bg-white text-center">
        <div className="max-w-4xl mx-auto bg-[#f8f9fa] p-10 md:p-16 rounded-[40px] border-2 border-dashed border-brand-gold/30">
          <div className="bg-brand-gold w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-10 shadow-lg">
             <ShieldCheck className="w-12 h-12 text-brand-blue" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-brand-blue mb-6">Compromisso e Transparência</h2>
          <div className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium space-y-4">
            <p>
              Eu creio plenamente no que Deus pode e vai fazer através desta jornada se houver fé, pois já vi o fruto dessas mensagens na vida de muitos. 
            </p>
            <p className="italic">
              "Para total tranquilidade, a plataforma que hospeda o material garante um período de 7 dias para avaliar todo o conteúdo. Se por qualquer motivo for entendido que este não é o momento ideal, é possível solicitar o reembolso total dentro desse prazo diretamente pela plataforma."
            </p>
          </div>
        </div>
      </Section>


      {/* 9. FAQ Section */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-brand-blue mb-4 tracking-tight">Perguntas Frequentes</h2>
          <div className="w-20 h-1.5 bg-brand-gold mx-auto" />
          <p className="mt-4 text-slate-500 font-medium tracking-wide">Tudo o que você precisa saber para começar agora.</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-4">
          {[
            { q: "Quando terei acesso ao material?", a: "O acesso é imediato! Assim que o pagamento for confirmado (na hora para Cartão ou Pix), você receberá um e-mail com todos os links." },
            { q: "Onde eu recebo o PDF do livro?", a: "O arquivo PDF será enviado diretamente para o seu e-mail cadastrado na hora da compra. Você pode baixar e ler no celular, tablet ou computador." },
            { q: "Como faço para ouvir as 60 ministrações?", a: "Os áudios estão organizados dentro de um canal exclusivo no Telegram. É muito simples: basta clicar no link que enviaremos e dar o play." },
            { q: "Por quanto tempo terei acesso à jornada?", a: "O seu acesso é vitalício. Isso significa que você paga uma única vez e o conteúdo é seu para sempre, para revisitar sempre que precisar." },
            { q: "Para quem é indicado este material?", a: "Indicado para toda pessoa que busca fortalecer a fé e encontrar uma direção diária em meio às tempestades." },
            { q: "Como a jornada funciona na prática?", a: "Cada dia conta com uma leitura poderosa no ebook e um áudio de ministração + oração. São apenas 15 minutos diários para fortalecer a mente." },
            { q: "Posso fazer no meu próprio ritmo?", a: "Com certeza! Embora o plano seja de 60 dias, você tem total liberdade para fazer mais devagar ou repetir os dias que mais tocaram seu coração." },
            { q: "Quais são as formas de pagamento?", a: "Pagamento via Pix ou Cartão de Crédito (em até 3x). A liberação é instantânea." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl border border-slate-100 bg-[#f8f9fa] hover:border-brand-gold/20 transition-all duration-300">
              <h4 className="font-bold text-brand-blue mb-2 text-lg flex gap-3">
                <span className="text-brand-gold font-black">?</span> {item.q}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed pl-6 border-l-2 border-brand-gold/10 ml-1.5">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>


      {/* 9. Urgency */}
      <section className="py-12 bg-brand-gold text-brand-blue text-center">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-4">
            <Clock className="w-10 h-10 animate-pulse text-brand-blue" />
            <h3 className="text-2xl font-bold uppercase tracking-tight">Uma nova rota de paz e fé</h3>
          </div>
          <p className="text-lg font-bold opacity-90">
            ⚡ Valor promocional de lançamento. Não deixe para amanhã a paz disponível.
          </p>
        </div>
      </section>

      {/* 10. Final Message */}
      <footer className="bg-[#071224] text-[#718096] px-6">
        <div className="max-w-7xl mx-auto py-12 text-center md:flex md:justify-between md:items-center">
          <div className="mb-6 md:mb-0 text-sm">
            © {new Date().getFullYear()} Jornada Cristã. Conteúdo com base bíblica.
          </div>
          <div className="italic text-sm border-t border-brand-gold/20 pt-4 md:border-t-0 md:pt-0">
            "A tempestade pode ser forte, mas reforçar o seu navio te garante a chegada em terra firme."
          </div>
        </div>
      </footer>
    </div>
  );
}
