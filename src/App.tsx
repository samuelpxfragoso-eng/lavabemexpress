import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  navItems, 
  testimonials, 
  fabricCareData, 
  differentials, 
  plans, 
  faqs 
} from './lib/data';
import { IconMap } from './lib/icons';
import { WhatsAppIcon } from './components/Icons';

// --- Sub-components ---

const VideoLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <div className={`relative overflow-hidden rounded-full border-2 border-[#16a34a]/20 shadow-sm ${className}`}>
    <img 
      src="https://res.cloudinary.com/dqukldtq1/image/upload/v1776655841/WhatsApp_Image_2026-04-20_at_12.28.37_AM_1_rowwtj.jpg"
      alt="LavaBem Express Logo"
      className="absolute inset-0 w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
  </div>
);

const Ticker = () => (
  <div className="fixed top-0 left-0 right-0 z-[60] bg-[#16a34a] text-white py-1 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] overflow-hidden whitespace-nowrap shadow-md">
    <div className="flex animate-marquee gap-12 items-center">
      {[1, 2, 3, 4].map((i) => (
        <React.Fragment key={i}>
          <span>OMO E COMFORT PROFISSIONAL INCLUSOS</span>
          <span className="w-1 h-1 bg-white rounded-full opacity-50" />
          <span>ABERTO TODOS OS DIAS • 07H ÀS 23H</span>
          <span className="w-1 h-1 bg-white rounded-full opacity-50" />
          <span>LAVAGEM E SECAGEM EM ATÉ 75 MINUTOS</span>
          <span className="w-1 h-1 bg-white rounded-full opacity-50" />
          <span>WI-FI E AMBIENTE CLIMATIZADO</span>
          <span className="w-1 h-1 bg-white rounded-full opacity-50" />
          <span>PAGAMENTO VIA PIX E CARTÃO NO TOTEM</span>
          <span className="w-1 h-1 bg-white rounded-full opacity-50" />
        </React.Fragment>
      ))}
    </div>
  </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-[24px] left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'px-4' : 'px-0'}`}>
      <div className={`container mx-auto transition-all duration-500 rounded-2xl flex justify-between items-center ${isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-xl py-3 px-6 border border-slate-200/50' : 'bg-transparent py-6 px-4'}`}>
        <div className="flex items-center gap-3 group cursor-pointer">
          <VideoLogo className={`${isScrolled ? 'w-10 h-10' : 'w-12 h-12'} transition-all duration-500`} />
          <span className={`text-3xl md:text-4xl font-brand transition-all duration-500 pt-2 ${isScrolled ? 'text-[#16a34a]' : 'text-[#16a34a]'}`}>LavaBem Express</span>
        </div>
        <nav className="hidden lg:flex gap-10">
          {navItems.map((item) => (
            <a 
              key={item.href} 
              href={item.href} 
              className={`text-xs uppercase tracking-widest font-bold transition-all hover:text-[#16a34a] relative group ${isScrolled ? 'text-slate-600' : 'text-slate-800'}`}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#16a34a] transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a 
            href="https://wa.link/se7bxv" 
            target="_blank" 
            className="bg-[#16a34a] hover:bg-[#15803d] text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg flex items-center gap-2 hover:shadow-emerald-200/50 hover:shadow-xl"
          >
            <WhatsAppIcon className="w-4 h-4" /> Fale conosco
          </a>
        </div>
      </div>
    </header>
  );
};

const Hero = () => (
  <section id="inicio" className="relative min-h-screen pt-32 pb-16 flex items-center bg-white overflow-hidden">
    {/* Abstract Background Elements */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f0fdf4] -z-10 rounded-l-[10vw]" />
    <div className="absolute top-[20%] left-[-5%] w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60 -z-10" />

    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        {/* Left Side Content */}
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-[#f0fdf4] text-[#16a34a] px-4 py-2 rounded-full mb-8 border border-emerald-100 shadow-sm animate-fade-in">
            <div className="w-2 h-2 bg-[#16a34a] rounded-full animate-pulse" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Referência na qualidade do serviço</span>
          </div>

          <h1 className="text-6xl md:text-[5.5rem] font-heading leading-[0.9] mb-8 text-slate-900 tracking-tighter">
            Lavanderia Self-service — <br />
            <span className="text-[#16a34a] italic drop-shadow-sm">Praticidade, Cuidado e Qualidade Exclusiva</span>
          </h1>

          <p className="text-xl text-slate-500 mb-10 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
            Na LavaBem Express você tem o cuidado que suas roupas merecem. Limpas, secas e perfumadas com Omo e Comfort em até 75 minutos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#planos" className="bg-[#16a34a] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#15803d] transition-all shadow-xl hover:shadow-emerald-200 focus:ring-4 focus:ring-emerald-100 active:scale-95">
              Ver Valores
            </a>
            <a href="#estrutura" className="bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:border-[#16a34a] hover:text-[#16a34a] transition-all shadow-md active:scale-95">
              Conheça o Espaço
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-400">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-white" alt="Usuário" />
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-1.5 text-yellow-400 mb-1">
                {[1, 2, 3, 4, 5].map(i => <IconMap.Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Video/Image */}
        <div className="flex-1 relative w-full lg:max-w-xl">
          <div className="relative group perspective-1000">
            {/* Shadow decoration */}
            <div className="absolute -inset-4 bg-[#16a34a]/10 rounded-[3rem] blur-2xl group-hover:bg-[#16a34a]/20 transition-all duration-700" />
            
            <div className="relative aspect-[4/5] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-slate-100 transform transition-all duration-700 hover:scale-[1.02] bg-slate-100">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="https://res.cloudinary.com/dqukldtq1/video/upload/v1776558133/Create_a_4second_1080p_202602161534_qxqvau.mp4" type="video/mp4" />
              </video>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating indicators like in the image */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%] bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-3xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#16a34a] flex items-center justify-center shadow-lg">
                  <IconMap.Waves className="text-white w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] text-white/70 uppercase font-black tracking-widest mb-1">Status</div>
                  <div className="text-white font-bold truncate">Qualidade OMO e Comfort</div>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white">
                  <IconMap.Wind className="w-5 h-5" />
                </div>
              </div>

              {/* Mute toggle indicator */}
              <button className="absolute top-8 right-8 w-12 h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/50 transition-colors">
                <IconMap.Droplets className="w-5 h-5" />
              </button>
            </div>
            
            {/* Decorative floaters */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-subtle border border-slate-50">
              <div className="bg-emerald-100 p-2 rounded-lg">
                <IconMap.Clock className="text-[#16a34a] w-5 h-5" />
              </div>
              <span className="font-bold text-sm whitespace-nowrap">Express: 75 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Structure = () => {
  const [index, setIndex] = useState(0);
  
  const media = [
    { type: 'video', src: 'https://res.cloudinary.com/dqukldtq1/video/upload/v1776558192/WhatsApp_Video_2026-04-17_at_5.08.49_PM_upajck.mp4' },
    { type: 'video', src: 'https://res.cloudinary.com/dqukldtq1/video/upload/v1776558191/WhatsApp_Video_2026-04-17_at_5.08.50_PM_mglcka.mp4' },
    { type: 'video', src: 'https://res.cloudinary.com/dqukldtq1/video/upload/v1776558191/WhatsApp_Video_2026-04-17_at_5.08.49_PM_1_y1tpkc.mp4' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558128/WhatsApp_Image_2026-04-17_at_5.08.50_PM_cfo12x.jpg' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558126/WhatsApp_Image_2026-04-17_at_5.08.49_PM_jr9yzv.jpg' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % media.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [media.length]);

  return (
    <section id="estrutura" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-heading text-[#16a34a] mb-4">Nossa Estrutura</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Um espaço moderno com Wi-Fi, climatização e máquinas de última geração para sua total comodidade.
        </p>
      </div>
      
      <div className="relative max-w-6xl mx-auto px-4">
        <div className="overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl border-8 border-slate-50 ring-1 ring-slate-200">
          <motion.div 
            className="flex"
            animate={{ x: `-${index * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50 && index < media.length - 1) setIndex(index + 1);
              if (info.offset.x > 50 && index > 0) setIndex(index - 1);
            }}
          >
            {media.map((item, idx) => (
              <div key={idx} className="min-w-full aspect-[16/10] relative group">
                {item.type === 'video' ? (
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                ) : (
                  <img 
                    src={item.src} 
                    alt="Estrutura LavaBem Express" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#16a34a] p-2 rounded-xl">
                      {item.type === 'video' ? <IconMap.Play className="w-4 h-4 text-white fill-current" /> : <IconMap.Camera className="w-4 h-4 text-white" />}
                    </div>
                    <span className="text-white font-bold uppercase tracking-widest text-xs">
                      {item.type === 'video' ? 'Vídeo da Estrutura' : 'Detalhes Internos'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Overlays - Hidden on mobile, visible on hover desktop */}
        <button 
          onClick={() => setIndex((index - 1 + media.length) % media.length)}
          className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40 hidden md:block"
        >
          <IconMap.ChevronDown className="w-6 h-6 rotate-90" />
        </button>
        <button 
          onClick={() => setIndex((index + 1) % media.length)}
          className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40 hidden md:block"
        >
          <IconMap.ChevronDown className="w-6 h-6 -rotate-90" />
        </button>
      </div>

      <div className="container mx-auto px-4 mt-12 text-center flex flex-col items-center gap-4">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#16a34a]">Arraste ou use os botões para explorar</p>
        <div className="flex gap-3">
          {media.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${index === idx ? 'w-8 bg-[#16a34a]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const InstagramSection = () => {
  const igMedia = [
    { type: 'video', src: 'https://res.cloudinary.com/dqukldtq1/video/upload/v1776558133/Create_a_4second_1080p_202602161534_qxqvau.mp4' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558122/Captura_de_tela_2026-02-16_171525_colvnq.png' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558122/Captura_de_tela_2026-02-16_171443_d6tnpd.png' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558122/Captura_de_tela_2026-02-16_171428_wcf2dh.png' },
    { type: 'image', src: 'https://res.cloudinary.com/dqukldtq1/image/upload/v1776558121/Captura_de_tela_2026-02-16_155418_owsgec.png' }
  ];

  const loopMedia = [...igMedia, ...igMedia];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <IconMap.Instagram className="w-8 h-8 text-[#16a34a]" />
          <h2 className="text-4xl md:text-5xl font-brand text-[#064e3b]">
            Siga-nos no Instagram
          </h2>
        </div>
        <p className="text-slate-500 text-lg">
          Confira o dia a dia da nossa lavanderia e fique por dentro das novidades e promoções!
        </p>
      </div>

      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide flex animate-marquee gap-6 px-4 py-4">
          {loopMedia.map((item, idx) => (
            <div 
              key={idx} 
              className="min-w-[280px] h-[350px] md:min-w-[320px] md:h-[400px] rounded-3xl overflow-hidden shadow-xl flex-shrink-0 transition-transform hover:scale-105 relative bg-slate-100 border border-slate-50"
            >
              {item.type === 'video' ? (
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={item.src} type="video/mp4" />
                </video>
              ) : (
                <img 
                  src={item.src} 
                  alt={`Instagram post ${idx}`} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      </div>

      <div className="text-center mt-12">
        <a 
          href="https://www.instagram.com/lavabemexpress?igsh=dnVrZ2dmM280em8z" 
          target="_blank" 
          className="inline-flex items-center gap-2 text-[#16a34a] font-bold text-lg hover:underline"
        >
          LavaBem Express <IconMap.Instagram className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};

const Testimonials = () => (
  <section id="depoimentos" className="py-24 bg-slate-900 text-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-heading mb-4 text-[#16a34a]">O que dizem nossos clientes</h2>
        <div className="flex justify-center gap-1 mb-8">
          {[1,2,3,4,5].map(i => <IconMap.Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#16a34a]/30 transition-colors">
            <p className="text-lg italic mb-6 opacity-90 leading-relaxed">"{t.text}"</p>
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-[#16a34a]/30" />
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-xs opacity-60 uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex flex-col items-center gap-8 bg-white/5 p-10 rounded-[3rem] border border-white/10 max-w-2xl mx-auto shadow-2xl">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-3">Já nos visitou?</h3>
          <p className="text-slate-400">Sua avaliação no Google nos ajuda a crescer e a oferecer o melhor serviço!</p>
        </div>
        <a 
          href="https://g.page/r/CauKQ-OVvvfuEAE/review" 
          target="_blank" 
          className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-[#16a34a] hover:text-white transition-all shadow-xl flex items-center gap-4 active:scale-95 group"
        >
          <div className="bg-yellow-400 p-2 rounded-lg group-hover:bg-white transition-colors">
            <IconMap.Star className="w-6 h-6 text-white group-hover:text-yellow-400 fill-current" />
          </div>
          Avaliar no Google
        </a>
      </div>
    </div>
  </section>
);

const Differentials = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-brand text-[#064e3b] mb-4">
          Nossos Diferenciais
        </h2>
        <p className="text-slate-500 text-lg">
          Tudo pensado para que lavar roupa deixe de ser um problema.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {differentials.map((item) => {
          const Icon = IconMap[item.icon];
          return (
            <div 
              key={item.id} 
              className="bg-[#064e3b] p-10 rounded-2xl transition-transform hover:scale-105 shadow-xl flex flex-col items-center text-center text-white"
            >
              <div className="text-[#10b981] mb-6">
                {Icon && <Icon className="w-12 h-12" />}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-emerald-100/70">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Plans = () => (
  <section id="planos" className="py-24 bg-slate-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-heading text-[#16a34a] mb-4">Nossos Valores</h2>
        <p className="text-slate-600 italic">Preço justo e economia real para o seu dia a dia.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`bg-white p-8 rounded-3xl shadow-xl border-2 flex flex-col h-full transform transition-all duration-300 hover:scale-[1.03] ${plan.isPopular ? 'border-[#16a34a] ring-4 ring-emerald-50' : 'border-emerald-100 shadow-slate-200/50'}`}
          >
            {plan.isPopular && (
              <div className="bg-[#16a34a] text-white text-[10px] uppercase font-black tracking-widest px-4 py-1 rounded-full self-start mb-4">
                Mais Retorno
              </div>
            )}
            <h3 className="text-xl font-bold mb-2 text-slate-800">{plan.name}</h3>
            <div className="text-2xl font-black text-[#16a34a] mb-6 leading-tight">{plan.price}</div>
            <ul className="space-y-3 mb-10 flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                  <IconMap.Check className="w-4 h-4 text-[#10b981] mt-0.5" /> 
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a 
              href="https://wa.link/se7bxv" 
              target="_blank" 
              className={`block text-center py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg active:scale-95 ${plan.isPopular ? 'bg-[#16a34a] text-white hover:bg-[#15803d]' : 'bg-slate-900 text-white hover:bg-black'}`}
            >
              Comprar Agora
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FabricCare = () => (
  <section id="cuidados" className="py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-heading text-[#16a34a] mb-4">Cuidados com Tecidos</h2>
        <p className="text-slate-600">Cada tipo de roupa merece uma atenção especial.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {fabricCareData.map((item) => {
          const Icon = IconMap[item.icon];
          return (
            <div key={item.id} className="p-8 rounded-2xl border border-slate-100 hover:border-[#16a34a]/20 hover:bg-slate-50 transition-all">
              <div className="w-12 h-12 bg-[#f0fdf4] rounded-xl flex items-center justify-center text-[#16a34a] mb-6">
                {Icon && <Icon className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.content}</p>
            </div>
          );
        })}
      </div>
      
      <div className="mt-16 max-w-3xl mx-auto bg-emerald-50 rounded-3xl p-8 border border-emerald-100 flex flex-col md:flex-row items-center gap-6 shadow-sm">
        <div className="bg-[#16a34a] p-4 rounded-2xl text-white shadow-lg">
          <IconMap.Lightbulb className="w-8 h-8" />
        </div>
        <div>
          <h4 className="text-[#064e3b] font-bold text-lg mb-1">Dica importante:</h4>
          <p className="text-emerald-900/70 leading-relaxed font-medium">
            Sempre confira a etiqueta da sua roupa antes de lavar ou secar. Ela indica a forma correta de cuidado para evitar manchas, encolhimento ou danos.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="text-4xl font-heading text-center text-[#16a34a] mb-12 text-[#16a34a]">Dúvidas Frequentes</h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <summary className="flex justify-between items-center p-6 cursor-pointer list-none hover:bg-slate-50 transition-colors">
              <span className="font-bold text-slate-800">{faq.question}</span>
              <IconMap.ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180 text-slate-400" />
            </summary>
            <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 bg-slate-50/50">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contato" className="py-24 bg-slate-50">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-heading text-[#16a34a] mb-8">Onde nos encontrar</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-xl shadow-sm">
                <IconMap.MapPin className="w-6 h-6 text-[#16a34a]" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Endereço</h4>
                <p className="text-slate-600">Rua Tenente Ary Tarragô, 2089 - Loja 2<br/>Passo das Pedras, Porto Alegre - RS</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-xl shadow-sm">
                <IconMap.Clock className="w-6 h-6 text-[#16a34a]" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Horário de Funcionamento</h4>
                <p className="text-slate-600">Todos os dias: 07:00 às 23:00</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-xl shadow-sm">
                <IconMap.Phone className="w-6 h-6 text-[#16a34a]" />
              </div>
              <div>
                <h4 className="font-bold text-lg">WhatsApp</h4>
                <p className="text-slate-600">(51) 99521-6883</p>
              </div>
            </div>
          </div>
          <div className="mt-10 flex gap-4">
            <a href="https://www.instagram.com/lavabemexpress?igsh=dnVrZ2dmM280em8z" target="_blank" className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-[#e1306c]">
              <IconMap.Instagram className="w-6 h-6" />
            </a>
            <a href="https://wa.link/se7bxv" target="_blank" className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-[#25d366]">
              <WhatsAppIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div className="h-[450px] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.5702517861965!2d-51.1348123!3d-29.9917387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95197779907c0001%3A0x6a0c0a96973e4a3d!2sR.%20Ten.%20Ary%20Tarrag%C3%B4%2C%202089%20-%20Loja%202%20-%20Passo%20das%20Pedras%2C%20Porto%20Alegre%20-%20RS%2C%2091225-001!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Mapa de localização"
          />
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white py-20 border-t border-slate-100 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10" />
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-4 group mb-8">
          <VideoLogo className="w-16 h-16" />
          <span className="text-4xl font-brand text-[#16a34a] transition-transform group-hover:scale-110">LavaBem Express</span>
        </div>
        <div className="flex gap-8 mb-10">
          {navItems.map(item => (
            <a key={item.href} href={item.href} className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-[#16a34a] transition-colors">{item.label}</a>
          ))}
        </div>
        <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-medium">© {new Date().getFullYear()} LavaBem Express - Porto Alegre. Todos os direitos reservados.</p>
        <div className="mt-8 flex gap-6 text-slate-300">
           {/* Simple divider or extra info if needed */}
        </div>
      </div>
    </div>
  </footer>
);

const WhatsAppWidget = () => (
  <a 
    href="https://wa.link/se7bxv" 
    target="_blank" 
    className="fixed bottom-8 right-8 z-[100] bg-[#22c55e] p-4 rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-90 animate-bounce-subtle"
  >
    <WhatsAppIcon className="w-8 h-8 text-white" />
  </a>
);

const App = () => {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white">
      <Ticker />
      <Header />
      <Hero />
      <Structure />
      <Differentials />
      <InstagramSection />
      <Plans />
      <FabricCare />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default App;