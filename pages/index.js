import { motion } from "framer-motion";
import { Beer, Heart, Laugh, Flame, ShieldAlert, Siren, MousePointer2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen relative selection:bg-pink-500 selection:text-white">
      
      {/* Navbar Fictícia (apenas visual, como na imagem) */}
      <nav className="absolute top-0 w-full flex justify-end p-6 gap-6 text-slate-400 text-sm font-medium z-10">
        <span className="hover:text-white cursor-pointer transition-colors">Next.js</span>
        <span className="hover:text-white cursor-pointer transition-colors">Inimigos</span>
        <span className="hover:text-white cursor-pointer transition-colors">Tawilloros</span>
      </nav>

      {/* Luz de fundo (Glow no canto superior esquerdo) */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Luz de fundo (Glow no canto inferior direito) */}
      <div className="fixed bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20 relative z-0">
        
        {/* --- HERO SECTION --- */}
        <section className="text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-9xl font-black mb-6 tracking-tighter"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400">
              INIMIGOS
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-light"
          >
            O santuário digital onde a amizade é testada, a dignidade é opcional e a zoeira não tem limites. 
            Bem-vindos ao futuro da nossa vergonha alheia.
          </motion.p>

          {/* Botão Neon Igual da Imagem */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-block group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <button className="relative px-8 py-4 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full leading-none flex items-center divide-x divide-gray-600">
              <span className="flex items-center space-x-5">
                <span className="pr-6 text-white font-bold text-lg text-shadow">Entre para Hall da Fama (ou da Vergonha)</span>
              </span>
              <span className="pl-6 text-white group-hover:text-gray-100 transition duration-200">
                 {/* Cursor Icon fake overlay */}
                 <MousePointer2 className="fill-white text-white absolute -bottom-6 -right-4 w-8 h-8 drop-shadow-lg" />
              </span>
            </button>
          </motion.div>
        </section>

        {/* --- GRID DE CARDS (REPLICAÇÃO VISUAL) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <Card 
            icon={Beer} 
            color="text-yellow-400" 
            borderColor="group-hover:border-yellow-500"
            ringColor="ring-yellow-500/20"
            title="Bebômetro" 
            desc="Acompanhamento histórico e a dor de cabeça do dia seguinte." 
          />
          
          <Card 
            icon={Heart} 
            color="text-pink-500" 
            borderColor="group-hover:border-pink-500"
            ringColor="ring-pink-500/20"
            title="Radar da Viadagem" 
            desc="Registro detalhado e suspeito de demonstrações de afeto." 
          />
          
          <Card 
            icon={Laugh} 
            color="text-green-400" 
            borderColor="group-hover:border-green-500"
            ringColor="ring-green-500/20"
            title="Mural de Prints" 
            desc="O comando de 'fui tapeado' e imagens fora de contexto." 
          />

          <Card 
            icon={Flame} 
            color="text-purple-500" 
            borderColor="group-hover:border-purple-500"
            ringColor="ring-purple-500/20"
            title="Inimigos Eternos" 
            desc="Aquele amigo que sempre queima a largada nas festas." 
          />

          <Card 
            icon={Siren} 
            color="text-orange-500" 
            borderColor="group-hover:border-orange-500"
            ringColor="ring-orange-500/20"
            title="Nossas Regras" 
            desc="Com um total de zero limites estabelecidos." 
          />

          <Card 
            icon={ShieldAlert} 
            color="text-cyan-400" 
            borderColor="group-hover:border-cyan-500"
            ringColor="ring-cyan-500/20"
            title="Aviso Legal" 
            desc="O jurídico mandou avisar que não somos responsáveis." 
          />

        </div>
      </main>
      
      {/* Brilho extra no rodapé direito como na imagem */}
      <div className="fixed bottom-0 right-0 w-64 h-64 bg-gradient-to-t from-orange-500/20 to-transparent blur-3xl pointer-events-none"></div>
    </div>
  );
}

// Componente Card Reutilizável com Design "Dark Glass"
function Card({ icon: Icon, color, title, desc, borderColor, ringColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl ${borderColor} hover:bg-slate-800`}
    >
      {/* Círculo do Ícone */}
      <div className={`w-16 h-16 rounded-full border-4 ${color} ${ringColor} flex items-center justify-center mb-6 bg-slate-900 group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={32} strokeWidth={2.5} />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed font-medium">
        {desc}
      </p>
    </motion.div>
  );
}