import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Play, 
  ExternalLink,
  Code2,
  Cpu,
  Target,
  Zap
} from 'lucide-react';

const App = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "5567992213622";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  // Métricas de Impacto
  const stats = [
    {
      label: "Impacto de Audiência",
      value: "3.0M+",
      desc: "Seguidores impactados através de conteúdo para grandes players (@oandersonribeiro01)."
    },
    {
      label: "Escala de Eventos",
      value: "3.000+",
      desc: "Participantes presenciais no MÉTODO TES (Captação & Edição)."
    }
  ];

  // Links dos YouTube Shorts atualizados
  const verticalVideos = [
    { id: "JgvBFVX1XMI", label: "Edit_01" },
    { id: "1rKkQa5dqNQ", label: "Viral_02" },
    { id: "8ytlJghzQeg", label: "Hook_03" }
  ];

  // Parâmetros otimizados para um player mais limpo:
  // modestbranding=1: Remove o logo do YouTube da barra de controlo
  // rel=0: Mostra apenas vídeos relacionados do mesmo canal
  // iv_load_policy=3: Remove anotações e watermarks de subscrição
  // controls=1: Mantém os controlos (necessário para o modestbranding funcionar em alguns browsers)
  const playerParams = "?modestbranding=1&rel=0&iv_load_policy=3&controls=1&disablekb=1";

  return (
    <div className="min-h-screen bg-[#050505] text-[#a1a1aa] font-sans p-4 md:p-8 lg:p-12 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* HEADER */}
        <header className="bg-[#080808] border border-white/5 rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="relative">
              <div className="w-32 h-32 md:w-44 md:h-44 rounded-[40px] overflow-hidden border border-white/5 p-1 shadow-2xl">
                <img 
                  src="https://i.imgur.com/IAIXPLC.jpeg" 
                  alt="Alan Collins" 
                  className="w-full h-full object-cover rounded-[36px]"
                  onError={(e) => {e.target.src='https://via.placeholder.com/300/080808/FFFFFF?text=Alan'}}
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-4 border-[#080808]"></div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono">Diretor de Marketing & Founder</span>
              <h1 className="text-4xl md:text-6xl font-light text-white leading-none tracking-tighter">
                Alan Collins <br/> Bazzano Pinheiro
              </h1>
              <p className="text-xl md:text-2xl text-zinc-400 font-light tracking-tight italic">Marketing, Produção de Vídeo e Foto</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4 text-center md:text-right">
            <div className="bg-white/5 border border-white/5 px-5 py-3 rounded-2xl">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-zinc-600 block mb-1 text-center font-mono uppercase">Agência A67mkt</span>
              <span className="text-white text-sm font-medium tracking-tight uppercase">Proprietário</span>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
               <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-[10px] text-zinc-400 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-[0.3em] font-black font-mono">
                 <Phone size={12} className="text-cyan-500" /> +55 67 99221-3622
               </a>
               <span className="text-[10px] text-zinc-700 uppercase tracking-[0.3em] font-black font-mono tracking-tighter">Brasil — Paraguai</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUNA ESQUERDA */}
          <main className="lg:col-span-8 space-y-6">
            
            {/* PERFIL */}
            <section className="bg-[#080808] border border-white/5 rounded-[40px] p-8 md:p-10 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono">Perfil Profissional</span>
              <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed tracking-tight">
                Estrategista focado na estruturação de presença digital para grandes players. Especialista em integrar <span className="text-white font-medium">Conteúdo Audiovisual de Elite</span> com tráfego pago e automação. Com histórico de colaboração em projetos de escala massiva (audiências de 3M+) e produção técnica para eventos presenciais de grande porte, meu foco é liderar estratégias que convertem autoridade visual em resultado comercial sustentável.
              </p>
            </section>

            {/* MÉTRICAS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-white/5 rounded-[32px] p-8 space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">{stat.label}</span>
                  <p className="text-4xl text-white font-light tracking-tighter">{stat.value}</p>
                  <p className="text-xs text-zinc-500 font-light italic">{stat.desc}</p>
                </div>
              ))}
            </div>

            {/* DESTAQUE MÉTODO TES */}
            <section className="bg-[#080808] border border-white/5 rounded-[40px] overflow-hidden">
              <div className="p-8 pb-4 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 block mb-2 font-mono">Featured Project</span>
                  <h2 className="text-2xl text-white font-light tracking-tighter">MÉTODO TES — Evento Presencial</h2>
                </div>
                <span className="text-[8px] text-zinc-700 font-black uppercase tracking-widest font-mono">16:9 Master Edit</span>
              </div>
              
              <div className="px-8 pb-4">
                <div className="aspect-video bg-black rounded-[32px] overflow-hidden border border-white/5 shadow-2xl relative group">
                  <iframe 
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/BQIB1TSdtUs${playerParams}`} 
                    title="MÉTODO TES — Alan Collins"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <a href="https://www.youtube.com/watch?v=BQIB1TSdtUs" target="_blank" rel="noreferrer" 
                     className="absolute top-4 right-4 bg-black/80 hover:bg-white hover:text-black transition-all text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-full border border-white/10 z-20 flex items-center gap-1 shadow-lg shadow-black/50">
                    Assistir no YouTube <ExternalLink size={10} />
                  </a>
                </div>
              </div>

              <div className="px-8 py-6">
                <p className="text-sm text-zinc-500 font-light leading-relaxed">
                  Coordenação da captação técnica e edição estratégica para o vídeo oficial. Um projeto focado em transmitir autoridade e escala para uma audiência qualificada de mais de 3 mil pessoas.
                </p>
              </div>
            </section>

            {/* REELS VERTICAIS */}
            <section className="bg-[#080808] border border-white/5 rounded-[40px] p-8 space-y-8">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase tracking-tighter">Social Content Portfolio (Shorts)</span>
                <span className="text-[9px] text-zinc-700 uppercase tracking-widest font-mono tracking-tighter">Vertical Format</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {verticalVideos.map((video) => (
                  <div key={video.id} className="group relative">
                    <div className="aspect-[9/16] bg-black rounded-[24px] overflow-hidden border border-white/5 group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl relative">
                      <iframe 
                        className="w-full h-full object-cover"
                        src={`https://www.youtube.com/embed/${video.id}${playerParams}`}
                        title={`Shorts ${video.label}`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      <div className="absolute bottom-3 left-3 pointer-events-none">
                        <span className="bg-black/50 backdrop-blur-md border border-white/10 text-[7px] text-white px-2 py-0.5 rounded font-mono uppercase tracking-tighter">
                          {video.label}
                        </span>
                      </div>
                      <a 
                        href={`https://www.youtube.com/shorts/${video.id}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="absolute top-3 right-3 bg-black/60 p-1.5 rounded-full border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity text-white hover:bg-white hover:text-black shadow-xl"
                      >
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TRAJETÓRIA */}
            <section className="bg-[#080808] border border-white/5 rounded-[40px] p-8 md:p-10 space-y-10">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">Trajetória de Autoridade</span>
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-2">
                  <h3 className="text-3xl font-light text-white tracking-tighter">Founder & Diretor de Marketing</h3>
                  <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest italic">A67mkt Agency</span>
                </div>
                
                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                  <ul className="space-y-4 text-sm font-light text-zinc-400">
                    <li className="flex flex-col gap-1 border-l border-white/10 pl-4">
                      <span className="text-white font-medium uppercase tracking-widest text-[10px] font-mono">MÉTODO TES</span>
                      <span className="text-xs italic leading-tight">Direção técnica de captação e edição para evento presencial de grande porte.</span>
                    </li>
                    <li className="flex flex-col gap-1 border-l border-white/10 pl-4">
                      <span className="text-white font-medium uppercase tracking-widest text-[10px] font-mono">@oandersonribeiro01</span>
                      <span className="text-xs italic leading-tight">Estratégia e produção para perfil de 3M+ seguidores.</span>
                    </li>
                    <li className="flex flex-col gap-1 border-l border-white/10 pl-4">
                      <span className="text-white font-medium uppercase tracking-widest text-[10px] font-mono">@pablomarcal1</span>
                      <span className="text-xs italic leading-tight">Apoio técnico no projeto La Casa Digital.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </main>

          {/* COLUNA DIREITA */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* FORMAÇÃO */}
            <section className="bg-[#080808] border border-white/5 rounded-[32px] p-8 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">Formação</span>
              <div className="space-y-6">
                <div className="relative pl-4 border-l border-white/10">
                  <p className="text-white font-medium text-lg tracking-tight leading-tight">Medicina</p>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1 tracking-widest italic">Univ. Central del Paraguay</p>
                  <p className="text-[9px] text-zinc-600 mt-2 uppercase font-black tracking-widest tracking-tighter font-mono">2023 — Atual</p>
                </div>
                <div className="relative pl-4 border-l border-white/10 opacity-60">
                  <p className="text-white font-medium text-md tracking-tight">Técnico em Informática</p>
                  <p className="text-[10px] text-zinc-500 font-mono mt-1 tracking-widest italic">IFMS — MS</p>
                </div>
              </div>
            </section>

            {/* ARSENAL */}
            <section className="bg-[#080808] border border-white/5 rounded-[32px] p-8 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">Arsenal Técnico</span>
              <div className="grid grid-cols-2 gap-2">
                {["PREMIERE", "LIGHTROOM", "META ADS", "CRM FLOWS"].map(tool => (
                  <span key={tool} className="bg-white/5 border border-white/5 px-2 py-1.5 rounded-lg text-[9px] text-white font-black text-center uppercase tracking-widest font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </section>

            {/* FICHA TÉCNICA */}
            <section className="bg-[#080808] border border-white/5 rounded-[32px] p-8 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">Ficha Técnica</span>
              <div className="space-y-4">
                {[
                  { label: "Nascimento", value: "24/05/2000" },
                  { label: "Estado Civil", value: "Casado" },
                  { label: "Idade", value: "25 anos" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest font-mono uppercase">{item.label}</p>
                    <p className="text-white font-light text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => window.open(whatsappLink, '_blank')}
                className="w-full bg-white text-black py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-zinc-200 transition-all active:scale-95 shadow-2xl"
              >
                WhatsApp Direct
              </button>
            </section>

            {/* SEÇÃO EXPERTISE TECH */}
            <section className="bg-[#080808] border border-white/5 rounded-[32px] p-8 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 font-mono uppercase">Expertise Tech</span>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white/5 border border-white/5 rounded-xl group hover:border-cyan-500/30 transition-colors">
                  <Code2 size={18} className="text-cyan-500 mt-1 shrink-0" />
                  <div>
                    <p className="text-white text-xs font-bold italic tracking-wider">Vibe Coding & AI</p>
                    <p className="text-zinc-500 text-[10px] mt-1 leading-relaxed">Desenvolvimento de fluxos inteligentes e projetos de automação para produtividade.</p>
                  </div>
                </div>
              </div>
            </section>

          </aside>
        </div>

        {/* FOOTER */}
        <footer className="pt-12 border-t border-zinc-900 flex justify-center pb-8">
          <p className="text-[10px] text-zinc-600 font-mono tracking-tighter uppercase">
            © {currentYear} ALAN COLLINS — BUILT WITH PRECISION
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;