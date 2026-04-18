import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ShoppingBag, 
  Users, 
  Target, 
  TrendingUp, 
  DollarSign, 
  AlertCircle,
  Clock,
  BookOpen,
  PieChart,
  MapPin,
  Calendar
} from 'lucide-react';

export default function App() {
  const externalLink = "https://checkout.escalepay.com/9664098";
  const anchorLink = "#oferta";

  const fadeInUp = {
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.4 }
  };

  return (
    <div className="min-h-screen">
      {/* 🟡 BARRA DE URGÊNCIA - Clean Minimal style */}
      <div className="bg-brand-secondary text-text-main py-3 px-4 sticky top-0 z-50 border-b-2 border-brand-secondary-dark font-bold text-xs md:text-sm uppercase tracking-wider text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 items-center">
          <div className="flex items-center gap-1.5">
            <span className="text-orange-600">🔥</span>
            <span>Acesso imediato • Vagas abertas hoje • Começa ainda hoje</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* 🧲 HERO SECTION - Centered Layout */}
        <section className="flex flex-col items-center mb-24">
          <motion.div 
            className="flex flex-col justify-center items-center text-center max-w-4xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-primary leading-[1.1] mb-6">
              Aprenda a começar um negócio de bolo no pote do zero
            </h1>
            <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-10 max-w-xl mx-auto">
              Guia simples e prático para iniciantes que querem começar com pouco dinheiro e vender no bairro ou na escola.
            </p>

            <div className="mb-10 w-full flex justify-center">
              <a href="https://ibb.co/DD0T40dv" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://i.ibb.co/BV0FL0kQ/Chat-GPT-Image-18-de-abr-de-2026-09-09-32.png" 
                  alt="Negócio Bolo no Pote do Zero" 
                  className="rounded-xl shadow-2xl border border-brand-border max-w-md w-full"
                  referrerPolicy="no-referrer"
                />
              </a>
            </div>
            
            <motion.a 
              href={anchorLink}
              className="bg-brand-primary hover:opacity-90 transition-opacity text-white px-10 py-5 rounded-lg inline-flex items-center justify-center gap-3 text-xl font-bold shadow-lg w-full md:w-auto"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              👉 QUERO COMEÇAR AGORA
            </motion.a>
          </motion.div>
        </section>

        {/* INFO SECTION - Problem & Benefits Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          <div className="space-y-6">
            {/* 🔥 PROBLEMA */}
            <motion.div 
              {...fadeInUp}
              className="bg-brand-card border border-brand-border border-l-4 border-l-brand-accent rounded-lg p-8 shadow-sm"
            >
              <h3 className="text-xs font-bold uppercase text-brand-accent mb-4 tracking-widest flex items-center gap-2">
                <XCircle size={16} /> O PROBLEMA
              </h3>
              <p className="text-text-muted leading-relaxed font-medium">
                Muitas pessoas querem ganhar dinheiro mas não sabem por onde começar, acham que precisam de muito ou têm medo de arriscar o pouco que têm.
              </p>
            </motion.div>

            {/* 🍰 SOLUÇÃO */}
            <motion.div 
              {...fadeInUp}
              className="bg-brand-card border border-brand-border rounded-lg p-8 shadow-sm"
            >
              <h3 className="text-xs font-bold uppercase text-brand-primary mb-4 tracking-widest flex items-center gap-2">
                <CheckCircle2 size={16} /> A SOLUÇÃO
              </h3>
              <p className="text-text-muted leading-relaxed font-medium">
                Este guia mostra como começar um pequeno negócio de bolo no pote de forma simples e prática, mesmo sem experiência. Criámos um passo a passo pensado na realidade local.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 📦 O QUE VAI RECEBER */}
            <motion.div 
              {...fadeInUp}
              className="bg-brand-card border border-brand-border rounded-lg p-8 shadow-sm flex flex-col"
            >
              <h3 className="text-xs font-bold uppercase text-brand-primary mb-6 tracking-widest flex items-center gap-2">
                <ShoppingBag size={16} /> O QUE RECEBE
              </h3>
              <div className="space-y-3">
                {[
                  "Começar com pouco",
                  "Receitas baratas",
                  "Como embalar",
                  "Calcular seu lucro",
                  "Plano de 7 dias"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 🎯 PARA QUEM É */}
            <motion.div 
              {...fadeInUp}
              className="bg-brand-card border border-brand-border rounded-lg p-8 shadow-sm flex flex-col"
            >
              <h3 className="text-xs font-bold uppercase text-green-600 mb-4 tracking-widest flex items-center gap-2">
                <Target size={16} /> PARA QUEM É
              </h3>
              <div className="space-y-2">
                {[
                  "Jovens: renda extra",
                  "Iniciantes totais",
                  "Negócio pequeno"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 💰 OFFER BOX / CTA FINAL */}
        <section id="oferta" className="max-w-3xl mx-auto scroll-mt-24">
          <motion.div 
            {...fadeInUp}
            className="bg-[#fefce8] border-2 border-dashed border-yellow-600 rounded-xl p-10 md:p-16 text-center"
          >
            <div className="text-brand-accent text-xs font-bold mb-4 uppercase tracking-[0.2em]">Oferta Limitada</div>
            <p className="text-sm font-bold uppercase text-text-muted mb-4">Acesso completo por apenas</p>
            
            <div className="mb-10">
              <div className="text-6xl md:text-8xl font-black text-text-main tracking-tight">199 MT</div>
              <p className="text-text-muted font-medium mt-4">Pagamento único • Entrega via WhatsApp/Email</p>
            </div>

            <motion.a 
              href={externalLink}
              className="bg-brand-primary hover:opacity-90 transition-opacity text-white w-full py-5 rounded-lg flex items-center justify-center gap-3 text-xl font-bold shadow-xl"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              👉 CLIQUE AQUI PARA COMEÇAR AGORA
            </motion.a>
            
            <p className="mt-8 text-xs text-text-muted italic opacity-70">
              💬 Este é um guia prático feito para a nossa realidade local.
            </p>
          </motion.div>
          
          <motion.div {...fadeInUp} className="mt-8 text-center text-xs text-text-muted font-bold opacity-60">
            <p>⚠️ Recebes o guia diretamente após o pagamento. Seguro e rápido.</p>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 text-center text-text-muted text-xs border-t border-brand-border">
        <p>&copy; {new Date().getFullYear()} Guia Bolo no Pote. Simplicidade e Resultados.</p>
      </footer>
    </div>
  );
}
