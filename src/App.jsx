import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, CheckCircle2, AlertTriangle, Star, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const visible = window.scrollY > window.innerHeight * 0.3;
      setIsVisible(visible);
      if (!visible) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navLinks = [
    { label: 'El Problema', id: 'problema' },
    { label: 'Los Ebooks',  id: 'pack'     },
    { label: 'Resultados',  id: 'resultados'},
    { label: 'FAQ',         id: 'faq'      },
  ];

  return (
    <nav
      className="fixed top-0 w-full z-50"
      style={{
        backgroundColor: 'rgba(7,11,20,0.94)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(138,155,176,0.07)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(-14px)',
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'opacity 380ms ease, transform 380ms ease',
      }}
    >
      {/* Main bar */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-10 h-[64px]">

        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <img
            src="https://res.cloudinary.com/dal6clylx/image/upload/v1778279429/Logo_512JDP_k6zkpl.png"
            alt="Juego del Poder"
            className="h-[38px] w-auto object-contain md:h-[42px]"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.removeProperty('display'); }}
          />
          {/* Fallback cuando no hay imagen */}
          <div style={{ display: 'none' }} className="flex items-center gap-[10px]">
            <div className="w-[30px] h-[30px] bg-gradient-to-br from-[#D4650A] to-[#B8200E] rounded-[5px] flex items-center justify-center shadow-[0_0_12px_rgba(212,101,10,0.5)]">
              <span className="font-display text-white text-[16px] leading-none select-none">J</span>
            </div>
            <span className="font-display text-[#EDE0C4] text-[17px] tracking-[0.08em] leading-none">
              JUEGO DEL PODER
            </span>
          </div>
        </div>

        {/* Desktop links — centro */}
        <div className="hidden md:flex items-center">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="font-sub text-[11.5px] uppercase tracking-[0.13em] text-[#8A9BB0] hover:text-[#EDE0C4] px-[14px] py-[6px] rounded-[4px] hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Derecha: CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="https://gumroad.com/PLACEHOLDER"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer bg-gradient-to-r from-[#D4650A] to-[#B8200E] text-white font-sub text-[12px] uppercase tracking-[0.1em] font-semibold px-[18px] py-[9px] rounded-[4px] shadow-[0_0_18px_rgba(212,101,10,0.38)] hover:shadow-[0_0_32px_rgba(212,101,10,0.65)] hover:brightness-110 transition-all duration-200 flex items-center gap-[7px] flex-shrink-0"
          >
            <span className="hidden md:inline">Quiero El Juego Completo</span>
            <span className="inline md:hidden">Comprar</span>
            <ArrowRight size={13} className="flex-shrink-0" />
          </a>

          {/* Hamburger — solo mobile */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Abrir menú"
            className="md:hidden w-[36px] h-[36px] flex flex-col items-center justify-center gap-[5px] cursor-pointer flex-shrink-0"
          >
            <span
              className="block w-[19px] h-[1.5px] bg-[#8A9BB0] rounded-full transition-all duration-300 origin-center"
              style={{ transform: menuOpen ? 'rotate(45deg) translateY(6.5px)' : 'none' }}
            />
            <span
              className="block w-[19px] h-[1.5px] bg-[#8A9BB0] rounded-full transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'none' }}
            />
            <span
              className="block w-[19px] h-[1.5px] bg-[#8A9BB0] rounded-full transition-all duration-300 origin-center"
              style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-6.5px)' : 'none' }}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: menuOpen ? '260px' : '0px',
          borderTop: menuOpen ? '1px solid rgba(138,155,176,0.07)' : '1px solid transparent',
        }}
      >
        <div className="px-5 pt-3 pb-5 flex flex-col gap-[2px]">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="font-sub text-[13px] uppercase tracking-[0.12em] text-[#8A9BB0] hover:text-[#EDE0C4] text-left w-full px-3 py-[11px] rounded-[4px] hover:bg-white/[0.04] transition-all duration-200 cursor-pointer border-b border-[#8A9BB0]/[0.06] last:border-none"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const overlayVideoRef = useRef(null);
  const heroVideoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStarted, setVideoStarted] = useState(false);
  const virtualScrollRef = useRef(0);

  const isMobile = useRef(
    typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  ).current;

  const VIRTUAL_SCROLL_MAX = 1400;
  const MOBILE_VIDEO  = 'https://res.cloudinary.com/dal6clylx/video/upload/f_mp4,vc_h264,q_auto/v1779370414/Camera_dolly_forward_chess_pieces_202605210932_fuebck.mov';
  const DESKTOP_VIDEO = 'https://res.cloudinary.com/dal6clylx/video/upload/f_mp4,vc_h264,q_auto/v1779364647/Video_JDP_tykfrj.mov';
  const VIDEO_URL = isMobile ? MOBILE_VIDEO : DESKTOP_VIDEO;

  // Lock / unlock body scroll during intro
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (!introDone) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
    }
    return () => { html.style.overflow = ''; body.style.overflow = ''; };
  }, [introDone]);

  // Safety fallback: skip intro after 12s if something fails
  useEffect(() => {
    if (introDone) return;
    const t = setTimeout(() => setIntroDone(true), 12000);
    return () => clearTimeout(t);
  }, [introDone]);

  // After intro: normal scroll-driven hero
  useEffect(() => {
    if (!introDone) return;
    let rafId;
    const onScroll = () => {
      rafId = requestAnimationFrame(() => {
        const p = Math.min(window.scrollY / (window.innerHeight * 2), 1);
        setProgress(p);
        if (heroVideoRef.current && heroVideoRef.current.duration) {
          heroVideoRef.current.currentTime = p * heroVideoRef.current.duration;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(rafId); };
  }, [introDone]);

  // MOBILE: first touch -> autoplay video, ended -> introDone
  useEffect(() => {
    if (introDone || !isMobile) return;

    const startVideo = () => {
      if (!overlayVideoRef.current) return;
      setVideoStarted(true);
      overlayVideoRef.current.play().catch(() => setIntroDone(true));
    };

    const blockScroll = (e) => { if (!introDone) e.preventDefault(); };

    window.addEventListener('touchstart', startVideo, { once: true, passive: true });
    window.addEventListener('touchmove', blockScroll, { passive: false });

    return () => {
      window.removeEventListener('touchstart', startVideo);
      window.removeEventListener('touchmove', blockScroll);
    };
  }, [introDone, isMobile]);

  // DESKTOP: virtual scroll scrubbing
  useEffect(() => {
    if (introDone || isMobile) return;
    const advance = (delta) => {
      if (delta <= 0) return;
      virtualScrollRef.current = Math.min(virtualScrollRef.current + delta, VIRTUAL_SCROLL_MAX);
      const vp = virtualScrollRef.current / VIRTUAL_SCROLL_MAX;
      setVideoProgress(vp);
      if (overlayVideoRef.current && overlayVideoRef.current.duration) {
        overlayVideoRef.current.currentTime = vp * overlayVideoRef.current.duration;
      }
      if (vp >= 1) setIntroDone(true);
    };
    const onWheel = (e) => { e.preventDefault(); advance(e.deltaY * 0.6); };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [introDone, isMobile]);

  const handleVideoEnded = () => setIntroDone(true);
  const handleTimeUpdate = () => {
    const v = overlayVideoRef.current;
    if (v && v.duration) setVideoProgress(v.currentTime / v.duration);
  };

  const globalOpacity = progress > 0.88 ? 1 - ((progress - 0.88) / 0.12) : 1;
  const show = (t) => introDone || progress >= t;

  const scrollToPack = (e) => {
    e.preventDefault();
    document.getElementById('pack')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── INTRO OVERLAY ── */}
      <div
        className="fixed inset-0 z-[60] bg-[#070B14]"
        style={{
          opacity: introDone ? 0 : 1,
          pointerEvents: introDone ? 'none' : 'auto',
          transition: introDone ? 'opacity 0.9s ease' : 'none',
        }}
      >
        <video
          ref={overlayVideoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnded}
          onTimeUpdate={handleTimeUpdate}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center center' }}
        />

        {/* Indicador inicial */}
        <div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-[10px] z-20 pointer-events-none"
          style={{
            opacity: videoStarted || videoProgress > 0.04 ? 0 : 1,
            transition: 'opacity 0.4s ease',
          }}
        >
          <span className="font-sub text-[13px] uppercase tracking-[0.25em] text-[#EDE0C4]">
            Desliza para Entrar
          </span>
          <ChevronDown className="w-5 h-5 text-[#D4650A] animate-bounce-custom" />
        </div>

        {/* Barra de progreso (mobile) */}
        {videoStarted && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 z-20">
            <div
              className="h-full bg-[#D4650A]"
              style={{ width: `${videoProgress * 100}%`, transition: 'width 0.1s linear' }}
            />
          </div>
        )}
      </div>

      {/* ── HERO SECTION (visible after intro) ── */}
      <section className="relative h-[200vh] w-full bg-[#070B14]">
        <div className="sticky top-0 h-[100vh] w-full overflow-hidden" style={{ opacity: introDone ? globalOpacity : 0 }}>

          <video
            ref={heroVideoRef}
            src={VIDEO_URL}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full opacity-50 bg-[#0F1623]"
            style={{ objectFit: 'cover', objectPosition: 'center center' }}
          />

          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{
              width: '500px',
              height: '100px',
              background: 'radial-gradient(ellipse, rgba(212,101,10,0.2) 0%, transparent 70%)'
            }}
          />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 w-[90%] max-w-[800px] flex flex-col items-center">

            <div
              className="inline-block border border-[#D4650A]/40 rounded-[3px] px-[14px] py-[5px] mb-5 transition-all duration-500 ease-out"
              style={{ opacity: show(0.15) ? 1 : 0, transform: show(0.15) ? 'translateY(0)' : 'translateY(20px)' }}
            >
              <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D4650A]">
                Lanzamiento 2025
              </span>
            </div>

            <h1
              className="font-display text-[#EDE0C4] uppercase leading-[0.93] tracking-[0.02em]"
              style={{ fontSize: 'clamp(52px, 8vw, 92px)' }}
            >
              <span className="block transition-all duration-700 ease-out" style={{ opacity: show(0.20) ? 1 : 0, transform: show(0.20) ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '0ms' }}>Siempre fuiste</span>
              <span className="block transition-all duration-700 ease-out" style={{ opacity: show(0.20) ? 1 : 0, transform: show(0.20) ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '80ms' }}>un jugador.</span>
              <span className="block transition-all duration-700 ease-out" style={{ opacity: show(0.20) ? 1 : 0, transform: show(0.20) ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '160ms' }}>Nunca te enseñaron</span>
              <span className="block transition-all duration-700 ease-out" style={{ opacity: show(0.20) ? 1 : 0, transform: show(0.20) ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '240ms' }}>a ganar.</span>
            </h1>

            <p
              className="font-sub text-[16px] uppercase tracking-[0.06em] text-[#8A9BB0] mt-5 transition-all duration-700 ease-out"
              style={{ opacity: show(0.30) ? 1 : 0, transform: show(0.30) ? 'translateY(0)' : 'translateY(20px)' }}
            >
              3 ebooks para entender las reglas que nadie te explicó.
            </p>

            <div
              className="flex flex-wrap justify-center gap-4 mt-[32px] transition-all duration-700 ease-out"
              style={{ opacity: show(0.38) ? 1 : 0, transform: show(0.38) ? 'translateY(0)' : 'translateY(20px)' }}
            >
              <a
                href="https://gumroad.com/PLACEHOLDER"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer btn-cta-pulse bg-gradient-to-r from-[#D4650A] via-[#CF4F0C] to-[#B8200E] text-white font-sub text-[15px] uppercase tracking-[0.12em] font-bold px-[40px] py-[18px] rounded-[4px] hover:brightness-110 hover:scale-[1.02] transition-all duration-200 flex items-center gap-3"
              >
                <span>Quiero El Juego Completo</span>
                <ArrowRight size={18} className="flex-shrink-0" />
              </a>

              <button
                onClick={scrollToPack}
                className="bg-transparent text-[#EDE0C4] border border-[#8A9BB0]/30 font-sub text-[14px] uppercase tracking-[0.1em] px-[32px] py-[15px] rounded-[4px] hover:border-[#D4650A]/50 hover:text-[#D4650A] transition-colors duration-200"
              >
                Ver qué incluye
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

const SectionDivider = () => (
  <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(138,155,176,0.1),transparent)' }} />
);

const FadeIn = ({ children, delay = 0, y = 24, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    });
    
    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

const ProblemaStack = () => {
  const sectionRef = useRef(null);
  const [activeCard, setActiveCard] = useState(-1);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [isOutroVisible, setIsOutroVisible] = useState(false);

  const cards = [
    {
      number: "01",
      label: "DINÁMICA DE CONTROL",
      title: "Tu jefe crea urgencia que solo le sirve a él",
      desc: "No es desorganización. Es una técnica documentada para mantenerte reactivo y dependiente de su aprobación. Tiene nombre. Tiene mecanismo. Tiene solución."
    },
    {
      number: "02",
      label: "VISIBILIDAD SELECTIVA",
      title: "Trabajas más que nadie. El reconocimiento llega a otro.",
      desc: "Hay un sistema de visibilidad en cada entorno laboral. Algunos lo conocen y lo usan. La mayoría opera sin saber que existe. Tú llevas tiempo en el segundo grupo."
    },
    {
      number: "03",
      label: "MANIPULACIÓN PSICOLÓGICA",
      title: "Algo está mal pero no puedes explicarlo con palabras",
      desc: "Esa sensación de que algo no cierra, de que quizás eres tú el problema. No lo eres. Esa sensación tiene nombre. Y cuando aprendes a nombrarlo, dejas de dudar de ti mismo."
    },
    {
      number: "04",
      label: "REGLAS NO ESCRITAS",
      title: "Tienes 20 y nadie te dijo cómo funciona esto",
      desc: "El dinero, las relaciones, el trabajo, las decisiones. Hay reglas que todos asumen que ya sabes porque alguien te las enseñó. Nadie te las enseñó."
    }
  ];

  useEffect(() => {
    let animationFrame;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = window.innerHeight * 4.5; // Reducido para transiciones más rápidas
      const scrollY = window.scrollY;

      setIsSectionVisible(scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight);

      const scrollInSection = scrollY - sectionTop;
      let progress = scrollInSection / window.innerHeight;
      progress = Math.max(0, Math.min(progress, 4.5));

      // Visibilidad General
      setIsIntroVisible(progress < 0.4);
      setIsOutroVisible(progress >= 3.3);

      // Lógica de cards: Rangos más cortos = scroll más rápido y responsivo
      let currentActive = -1;
      if (progress >= 0.5 && progress < 1.2) currentActive = 0;
      else if (progress >= 1.2 && progress < 1.9) currentActive = 1;
      else if (progress >= 1.9 && progress < 2.6) currentActive = 2;
      else if (progress >= 2.6 && progress < 3.3) currentActive = 3;
      else if (progress >= 3.3) currentActive = 4; // Fase Outro

      setActiveCard(currentActive);
    };

    const onScroll = () => {
      animationFrame = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const getCardStyle = (index) => {
    // Si estamos en la fase Outro, las cards se desvanecen hacia arriba
    if (activeCard >= 4) {
      return {
        opacity: 0,
        transform: 'translateY(-60px) scale(0.9)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: 'none'
      };
    }

    // Card próxima a entrar
    if (index > activeCard) {
      return {
        opacity: 0,
        transform: 'translateY(60px) scale(0.95)',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: 'none',
        pointerEvents: 'none'
      };
    }

    // Card Activa
    if (index === activeCard) {
      return {
        opacity: 1,
        transform: 'translateY(0) scale(1)',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: '0 0 0 1px rgba(212,101,10,0.2), 0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(212,101,10,0.06)',
        pointerEvents: 'auto'
      };
    }

    // Cards anteriores apiladas atrás
    const distance = activeCard - index;
    if (distance === 1) return { opacity: 0.65, transform: 'translateY(-15px) scale(0.97)', transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', pointerEvents: 'none' };
    if (distance === 2) return { opacity: 0.45, transform: 'translateY(-30px) scale(0.94)', transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', pointerEvents: 'none' };
    if (distance >= 3) return { opacity: 0.25, transform: 'translateY(-45px) scale(0.91)', transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', pointerEvents: 'none' };
  };

  return (
    <div id="problema" ref={sectionRef} className="relative w-full bg-[#070B14]" style={{ height: '450vh' }}>
      
      {/* PROGRESS INDICATOR */}
      <div 
        className={`fixed right-[32px] top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col gap-[12px] transition-opacity duration-300 ${isSectionVisible && activeCard >= 0 && activeCard <= 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        {cards.map((_, idx) => {
          let dotStyle = "bg-[#8A9BB0]/20 scale-100 opacity-100";
          if (idx < activeCard) dotStyle = "bg-[#C5251A] opacity-50 scale-100";
          if (idx === activeCard) dotStyle = "bg-[#D4650A] shadow-[0_0_8px_rgba(212,101,10,0.6)] scale-[1.3] opacity-100";
          
          return (
            <div 
              key={idx} 
              className={`w-[6px] h-[6px] rounded-full transition-all duration-300 ${dotStyle}`}
            />
          );
        })}
      </div>

      {/* SINGLE CONTROLLABLE STICKY WRAPPER */}
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden flex items-center justify-center">
        
        {/* GLOW DE FONDO */}
        <div className="absolute inset-0 pointer-events-none z-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(21,34,56,0.6) 0%, transparent 70%)' }} />
        
        {/* INTRO */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 transition-all duration-700 ease-in-out z-10"
          style={{
            opacity: isIntroVisible ? 1 : 0,
            transform: isIntroVisible ? 'translateY(0)' : 'translateY(-40px)',
            pointerEvents: isIntroVisible ? 'auto' : 'none'
          }}
        >
          <span className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#D4650A] mb-[20px]">
            El Problema
          </span>
          <h2 
            className="font-display text-[#EDE0C4] leading-[0.93] tracking-[0.02em] whitespace-pre-line"
            style={{ fontSize: 'clamp(56px, 8vw, 88px)' }}
          >
            {"LO QUE NADIE\nTE NOMBRA"}
          </h2>
          <p className="font-sub text-[15px] text-[#8A9BB0] uppercase tracking-[0.06em] mt-[20px]">
            Cuatro situaciones que ya viviste. Ahora tienen nombre.
          </p>
          
          <div className="mt-[48px] animate-bounce-custom">
            <ChevronDown className="w-6 h-6 text-[#D4650A]" />
          </div>
        </div>

        {/* CARDS MASTER CONTAINER */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="absolute bg-[#131D2E] border-l-[4px] border-[#C5251A] rounded-r-[12px] p-[32px] px-[28px] md:p-[48px] md:px-[44px] overflow-hidden will-change-transform"
              style={{
                width: 'min(680px, 92vw)',
                ...getCardStyle(index)
              }}
            >
              <div className="absolute right-[-10px] bottom-[-20px] font-display text-[100px] md:text-[140px] text-[#C5251A]/5 leading-none pointer-events-none select-none z-0">
                {card.number}
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-[28px]">
                  <span className="font-sub text-[10px] uppercase tracking-[0.25em] text-[#C5251A]">
                    {card.label}
                  </span>
                  <span className="font-sub text-[11px] text-[#8A9BB0]/40 tracking-[0.1em]">
                    {card.number} / 04
                  </span>
                </div>

                <h3 className="font-sub text-[20px] md:text-[24px] font-medium text-[#EDE0C4] leading-[1.3] mb-[16px]">
                  {card.title}
                </h3>
                
                <p className="font-body text-[14px] md:text-[15px] text-[#8A9BB0] leading-[1.75] max-w-[520px]">
                  {card.desc}
                </p>

                <div className="w-[40px] h-[2px] mt-[32px]" style={{ background: 'linear-gradient(90deg, #C5251A, transparent)' }} />
              </div>
            </div>
          ))}
        </div>

        {/* OUTRO */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 transition-all duration-700 ease-out z-30"
          style={{
            opacity: isOutroVisible ? 1 : 0,
            transform: isOutroVisible ? 'translateY(0)' : 'translateY(40px)',
            pointerEvents: isOutroVisible ? 'auto' : 'none'
          }}
        >
          <h2 
            className="font-display text-[#8A9BB0] leading-none transition-all duration-700"
            style={{ fontSize: 'clamp(48px, 6vw, 72px)' }}
          >
            Ya sabes cómo se siente.
          </h2>
          
          <h2 
            className="font-display text-[#EDE0C4] leading-none transition-all duration-700 delay-150 mt-2"
            style={{ fontSize: 'clamp(48px, 6vw, 72px)' }}
          >
            Ahora aprende cómo se llama.
          </h2>

          <button 
            onClick={() => document.getElementById('pack')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border border-[#D4650A]/45 text-[#D4650A] font-sub text-[14px] uppercase tracking-[0.1em] px-[32px] py-[14px] rounded-[4px] mt-[36px] hover:bg-[#D4650A]/10 transition-colors duration-300"
          >
            Ver el pack →
          </button>
        </div>

      </div>
    </div>
  );
};

const EtherealBackground = ({ color = 'rgba(197, 37, 26, 0.45)' }) => {
  const feColorMatrixRef = useRef(null);
  const id = "ethereal-shadow-pack";

  useEffect(() => {
    let animationId;
    const duration = 25000; 
    const start = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = ((now - start) % duration) / duration;
      const hueValue = progress * 360;

      if (feColorMatrixRef.current) {
        feColorMatrixRef.current.setAttribute("values", String(hueValue));
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)'
      }}
    >
      <div 
        className="absolute inset-[-60px]" 
        style={{ filter: `url(#${id}) blur(6px)` }}
      >
        <svg style={{ position: "absolute", width: 0, height: 0 }}>
          <defs>
            <filter id={id}>
              <feTurbulence result="undulation" numOctaves="2" baseFrequency="0.001,0.003" seed="0" type="turbulence" />
              <feColorMatrix ref={feColorMatrixRef} in="undulation" type="hueRotate" values="180" />
              <feColorMatrix in="dist" result="circulation" type="matrix" values="4 0 0 0 1  4 0 0 0 1  4 0 0 0 1  1 0 0 0 0" />
              <feDisplacementMap in="SourceGraphic" in2="circulation" scale="60" result="dist" />
              <feDisplacementMap in="dist" in2="undulation" scale="60" result="output" />
            </filter>
          </defs>
        </svg>
        <div
          style={{
            backgroundColor: color,
            maskImage: `url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')`,
            maskSize: "cover",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            width: "100%",
            height: "100%",
            opacity: 0.75
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png")`,
          backgroundSize: "240px",
          backgroundRepeat: "repeat",
          opacity: 0.15,
          mixBlendMode: "overlay"
        }}
      />
    </div>
  );
};

const AutomatedGlowCard = ({ children, delayOffset = 0, className = "" }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    let animationId;
    const duration = 4000; 

    const animate = () => {
      if (cardRef.current) {
        const now = Date.now();
        const progress = ((now + delayOffset) % duration) / duration;

        const xp = Math.sin(progress * Math.PI * 2) * 0.5 + 0.5;
        const yp = Math.cos(progress * Math.PI * 2) * 0.5 + 0.5;

        const rect = cardRef.current.getBoundingClientRect();
        const x = xp * rect.width;
        const y = yp * rect.height;

        cardRef.current.style.setProperty('--x', x.toFixed(2));
        cardRef.current.style.setProperty('--xp', xp.toFixed(2));
        cardRef.current.style.setProperty('--y', y.toFixed(2));
        cardRef.current.style.setProperty('--yp', yp.toFixed(2));
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [delayOffset]);

  const baseStyles = {
    '--base': '4', 
    '--spread': '0',
    '--radius': '8',
    '--border': '1',
    '--backdrop': '#0F1623',
    '--backup-border': 'rgba(138,155,176,0.1)',
    '--size': '200',
    '--outer': '1',
    '--border-size': 'calc(var(--border, 1) * 1px)',
    '--spotlight-size': 'calc(var(--size, 150) * 1px)',
    '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 4) 77% 44% / 0.15), transparent
    )`,
    backgroundColor: 'var(--backdrop, transparent)',
    backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
    backgroundPosition: '50% 50%',
    border: 'var(--border-size) solid var(--backup-border)',
    position: 'relative',
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={baseStyles}
      className={`relative grid shadow-lg p-6 backdrop-blur-sm ${className}`}
    >
      <div data-glow className="glow-inner"></div>
      <div className="relative z-10 w-full flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
};

const Pack = () => {
  const sectionRef = useRef(null);
  const [revealP, setRevealP] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 → sección fuera del viewport, 1 → sección bien visible
      const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));
      setRevealP(p);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ebooks = [
    {
      img: "https://res.cloudinary.com/dal6clylx/image/upload/v1778279430/Implanta_la_Duda-Vol1_rod0fr.png",
      badge: "MÉTODO SOMBRA · VOL. 1", badgeType: "red",
      title: "Implanta la Duda, Siembra el Caos",
      desc: "5 técnicas del Método Sombra para debilitar psicológicamente a quien te controla.",
      bullets: [
        "Cómo desactivar la autoridad sin confrontación",
        "Técnicas de duda estratégica documentadas",
        "Protocolos de respuesta ante abuso laboral",
        "Recupera control sin que lo noten"
      ]
    },
    {
      img: "https://res.cloudinary.com/dal6clylx/image/upload/v1778279430/IMPLANTA_LA_DUDA._CREA_EL_CAOS._Vol2_qfzyco.png",
      badge: "MÉTODO SOMBRA · VOL. 2", badgeType: "red",
      title: "Implanta la Duda, Crea el Caos",
      desc: "15 técnicas avanzadas + 5 protocolos mentales para dominar el entorno sin levantar la voz.",
      bullets: [
        "15 técnicas avanzadas de posicionamiento",
        "5 protocolos mentales de dominio silencioso",
        "Edición 2025 — Método Sombra completo",
        "Para quien ya terminó el Vol. 1"
      ]
    },
    {
      img: "https://res.cloudinary.com/dal6clylx/image/upload/v1778279430/Nadie_te_ense%C3%B1a_a_tener_20_iheat2.png",
      badge: "GUÍA DE VIDA", badgeType: "steel",
      title: "Nadie te Enseña a Tener 20",
      desc: "Manual táctico para no perderte. Las reglas que todos asumen que ya sabes.",
      bullets: [
        "Reglas del dinero que el sistema no explica",
        "Cómo navegar relaciones sin perder identidad",
        "Decisiones de carrera que nadie te guía a tomar",
        "El manual que deberías haber tenido a los 18"
      ]
    }
  ];

  return (
    <section
      id="pack"
      ref={sectionRef}
      className="py-20 px-5 md:py-[120px] md:px-10 relative overflow-hidden"
      style={{ backgroundColor: '#070B14' }}
    >
      {/* ── Imagen de fondo con reveal por scroll + parallax ── */}
      <div
        className="absolute inset-0 z-0"
        style={{ opacity: revealP * 0.92 }}
      >
        <img
          src="https://res.cloudinary.com/dal6clylx/image/upload/v1778282404/Back-JDP_jkqurz.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          style={{ transform: `translateY(${(1 - revealP) * 55}px)` }}
        />
        {/* Overlay oscuro para que el contenido sea legible */}
        <div className="absolute inset-0" style={{ background: 'rgba(7,11,20,0.58)' }} />
      </div>

      {/* ── Gradiente fusión — arriba ── */}
      <div
        className="absolute top-0 inset-x-0 z-10 pointer-events-none"
        style={{ height: '200px', background: 'linear-gradient(to bottom, #070B14 0%, transparent 100%)' }}
      />

      {/* ── Gradiente fusión — abajo ── */}
      <div
        className="absolute bottom-0 inset-x-0 z-10 pointer-events-none"
        style={{ height: '200px', background: 'linear-gradient(to top, #070B14 0%, transparent 100%)' }}
      />

      {/* Acento Ethereal suavizado */}
      <EtherealBackground color="rgba(197, 37, 26, 0.18)" />

      {/* ── Contenido ── */}
      <div className="relative z-20 max-w-6xl mx-auto">
        <FadeIn className="text-center mb-[64px]">
          <span className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#D4650A]">
            El Juego Completo
          </span>
          <h2 className="font-display text-[52px] text-[#EDE0C4] leading-none mt-2 drop-shadow-lg">
            LOS 3 EBOOKS
          </h2>
          <p className="font-sub text-[16px] text-[#8A9BB0] mt-[12px] drop-shadow">
            Todo lo que necesitas. En un solo pack.
          </p>
        </FadeIn>

        <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {ebooks.map((ebook, idx) => (
            <FadeIn key={idx} delay={idx * 150} className="h-full">
              <div className="bg-[#152238]/85 backdrop-blur-md border border-[#D4650A]/20 rounded-[8px] overflow-hidden group hover:border-[#D4650A]/60 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col shadow-2xl shadow-[#070B14]/50">

                <div className="w-full aspect-[2/3] bg-[#070B14] relative">
                  <img
                    src={ebook.img}
                    alt={ebook.title}
                    className="w-full h-full object-cover relative z-10"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center border border-[#152238] z-0">
                    <span className="text-[#8A9BB0] font-sub text-[10px] tracking-widest">[ IMG ]</span>
                  </div>
                </div>

                <div className="p-[24px] flex-grow flex flex-col">
                  <div className={`self-start font-body text-[10px] uppercase tracking-[0.12em] px-[10px] py-[4px] rounded-[3px] mb-[12px] border ${
                    ebook.badgeType === 'red'
                      ? 'bg-[#C5251A]/20 text-[#E85550] border-[#C5251A]/40'
                      : 'bg-[#8A9BB0]/15 text-[#8A9BB0] border-[#8A9BB0]/30'
                  }`}>
                    {ebook.badge}
                  </div>

                  <h3 className="font-sub text-[17px] font-medium text-[#EDE0C4] mb-[8px]">
                    {ebook.title}
                  </h3>

                  <p className="font-body text-[13px] text-[#8A9BB0] leading-[1.6] mb-[16px]">
                    {ebook.desc}
                  </p>

                  <ul className="list-none flex flex-col gap-2 mt-auto">
                    {ebook.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="font-body text-[13px] text-[#E8ECF2] pl-[14px] relative">
                        <span className="absolute left-0 top-[8px] w-[4px] h-[4px] bg-[#D4650A] rounded-full"></span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400}>
          <div className="max-w-[580px] mx-auto mt-[64px] bg-[#152238]/85 backdrop-blur-md border border-[#D4650A]/40 rounded-[12px] p-[48px] text-center shadow-2xl shadow-black/60 relative z-10">
            <span className="font-sub text-[11px] uppercase tracking-[0.25em] text-[#D4650A]">
              Pack Completo
            </span>

            <div className="font-body text-[18px] text-[#8A9BB0] line-through mt-[16px]">
              $47
            </div>

            <div className="font-display text-[72px] text-[#EDE0C4] leading-none">
              $16 USD
            </div>

            <div className="font-body text-[13px] text-[#8A9BB0] mt-[8px]">
              Acceso inmediato · PDF · 3 archivos separados
            </div>

            <div className="mt-[28px] flex flex-col items-center gap-[12px]">
              <span className="bg-[#C5251A] text-white font-body text-[10px] uppercase tracking-[0.18em] px-[14px] py-[5px] rounded-full font-medium shadow-[0_0_12px_rgba(197,37,26,0.5)]">
                Precio de lanzamiento
              </span>
              <a
                href="https://gumroad.com/PLACEHOLDER"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer btn-cta-pulse w-full bg-gradient-to-r from-[#D4650A] via-[#CF4F0C] to-[#B8200E] text-white font-sub text-[17px] uppercase tracking-[0.1em] font-bold p-[20px] rounded-[6px] hover:brightness-110 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <span>Quiero El Juego Completo</span>
                <ArrowRight size={20} className="flex-shrink-0" />
              </a>
            </div>

            <div className="font-body text-[12px] text-[#8A9BB0]/50 mt-[12px]">
              Sin reembolso · Contenido digital · Compra definitiva
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const TestimonialColumn = ({ testimonials, duration = 15, className = "" }) => {
  return (
    <div className={`w-full max-w-xs mx-auto md:max-w-none flex-1 overflow-hidden ${className}`}>
      <div 
        className="flex flex-col gap-4 w-full animate-marquee-vertical"
        style={{ animationDuration: `${duration}s` }}
      >
        {[...Array(2)].map((_, i) => (
          <React.Fragment key={i}>
            {testimonials.map((review, idx) => (
              <div key={idx} className="bg-[#0F1623] border border-[#8A9BB0]/10 rounded-[8px] p-[24px] w-full flex-shrink-0 relative overflow-hidden group hover:border-[#C5251A]/40 transition-colors duration-300">
                <div className="flex items-center gap-2 mb-[12px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#8A9BB0" className="flex-shrink-0">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                  </svg>
                  <span className="font-sub text-[12px] text-[#8A9BB0]">{review.user}</span>
                </div>
                <p className="font-body text-[14px] text-[#E8ECF2] leading-[1.65] italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const SocialProof = () => {
  const stats = [
    { num: "2 AÑOS", label: "de contenido activo" },
    { num: "+90 MIL", label: "personas en TikTok" },
    { num: "+120", label: "contenidos" }
  ];

  const allReviews = [
    { user: "@usuario_tiktok", text: "Esto que explicas lo viví 3 años y pensé que era mi culpa. No lo era." },
    { user: "@laura.hr", text: "Trabajo en Recursos Humanos y confirmo: todo lo que dice el Vol 1 es exactamente cómo operamos a puerta cerrada." },
    { user: "@carlos.emprende", text: "No es motivación, es estrategia pura. Dejé de ser el 'buen tipo' y empecé a ser respetado." },
    { user: "@usuario_tiktok", text: "El canal que más me ha ayudado a entender lo que sentía en el trabajo." },
    { user: "@diegoconsultor", text: "Me despidieron por ser ingenuo. Leí los ebooks y ahora entiendo exactamente la jugada que me hicieron." },
    { user: "@usuario_tiktok", text: "Nadie habla de esto de esta manera. Directo y sin romantismos." },
    { user: "@ana_finanzas", text: "El Método Sombra es brutal. Desarmé a un colega tóxico en dos semanas sin que se diera cuenta." },
    { user: "@marcos_p", text: "Apliqué la ley del silencio en mi evaluación de desempeño. Me subieron el sueldo un 20% sin pedirlo." },
    { user: "@usuario_tiktok", text: "Llevo un año siguiendo y cada video me explica algo que sentía pero no nombraba." }
  ];

  const col1 = allReviews.slice(0, 3);
  const col2 = allReviews.slice(3, 6);
  const col3 = allReviews.slice(6, 9);

  return (
    <section id="resultados" className="py-20 px-5 md:py-[120px] md:px-10 bg-[#070B14]">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex justify-center gap-6 md:gap-[40px] flex-wrap mb-[64px]">
            {stats.map((stat, idx) => (
              <AutomatedGlowCard 
                key={idx} 
                delayOffset={idx * 1333} 
                className="w-full md:w-[280px] rounded-[8px]"
              >
                <div className="font-display text-[52px] text-[#EDE0C4] leading-none">{stat.num}</div>
                <div className="font-sub text-[12px] uppercase tracking-[0.1em] text-[#8A9BB0] mt-[6px] text-center">
                  {stat.label}
                </div>
              </AutomatedGlowCard>
            ))}
          </div>
          
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#8A9BB0]/10 to-transparent mb-[64px]" />
        </FadeIn>

        <FadeIn className="text-center mb-[48px]">
          <span className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#D4650A]">
            Lo que dicen
          </span>
          <h2 className="font-display text-[40px] md:text-[52px] text-[#EDE0C4] leading-none mt-2">
            RESULTADOS REALES
          </h2>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="relative h-[600px] overflow-hidden max-w-[1000px] mx-auto">
            <div className="absolute inset-x-0 top-0 h-[120px] bg-gradient-to-b from-[#070B14] via-[#C5251A]/20 to-transparent z-10 pointer-events-none" />
            
            <div className="flex justify-center gap-4 h-full">
              <TestimonialColumn testimonials={col1} duration={25} />
              <TestimonialColumn testimonials={col2} duration={32} className="hidden md:flex" />
              <TestimonialColumn testimonials={col3} duration={28} className="hidden lg:flex" />
            </div>

            <div className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[#070B14] via-[#C5251A]/20 to-transparent z-10 pointer-events-none" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-[#8A9BB0]/10 py-[24px] cursor-pointer" onClick={onClick}>
      <div className="flex justify-between items-center gap-4">
        <h4 className="font-sub font-medium text-[#EDE0C4] text-[16px]">{question}</h4>
        <div 
          className="text-[#D4650A] text-[22px] transition-transform duration-300 flex-shrink-0 leading-none"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </div>
      </div>
      <div 
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ 
          maxHeight: isOpen ? '500px' : '0px',
          opacity: isOpen ? 1 : 0
        }}
      >
        <p className="font-body text-[#8A9BB0] text-[14px] leading-[1.7] pt-[16px]">{answer}</p>
      </div>
    </div>
  );
};

const FinalCTA = () => {
  const sectionRef = useRef(null);
  const [revealP, setRevealP] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const animStartRef = useRef(null);
  const rafRef = useRef(null);

  const STAGGER_MS = 240;
  const FALL_MS    = 1700;
  const TOTAL_MS   = 6 * STAGGER_MS + FALL_MS; // ~3140ms para los 7 assets

  // Reveal del contenido central — sigue siendo scroll-driven
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.62)));
      setRevealP(p);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lluvia — se dispara automáticamente al entrar la sección al viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && animStartRef.current === null) {
            animStartRef.current = Date.now();
            const tick = () => {
              const t = Date.now() - animStartRef.current;
              setElapsed(Math.min(t, TOTAL_MS));
              if (t < TOTAL_MS) {
                rafRef.current = requestAnimationFrame(tick);
              }
            };
            rafRef.current = requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // animIdx define el orden de caída intercalado L-R-L-R-L-R-L
  const leftAssets = [
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455821/5_cxaqjd.png",  alt: "Alfil",    top: "7%",  left: "12px", w: 160, rot: -18, animIdx: 0, startY: -420 },
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455772/1_dmtvot.png",  alt: "Vol.1",    top: "26%", left: "24px", w: 210, rot:   8, animIdx: 2, startY: -560 },
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455795/6_xbnh4o.png",  alt: "Torre",    top: "53%", left: "8px",  w: 155, rot: -13, animIdx: 4, startY: -700 },
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455795/3_cr4yi8.png",  alt: "Nadie 20", top: "70%", left: "20px", w: 200, rot:   6, animIdx: 6, startY: -850 },
  ];

  const rightAssets = [
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455795/7_regboq.png",  alt: "Rey",   top: "11%", right: "14px", w: 168, rot:  14, animIdx: 1, startY: -440 },
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455794/2_bbnxsk.png",  alt: "Vol.2", top: "40%", right: "26px", w: 205, rot:  -9, animIdx: 3, startY: -640 },
    { url: "https://res.cloudinary.com/dal6clylx/image/upload/v1778455795/4_rhrmon.png",  alt: "Peón",  top: "67%", right: "10px", w: 145, rot:  17, animIdx: 5, startY: -790 },
  ];

  const getRainStyle = ({ top, left, right, w, rot, animIdx, startY }) => {
    const start = animIdx * STAGGER_MS;
    const local = Math.max(0, Math.min(1, (elapsed - start) / FALL_MS));
    const eased = 1 - Math.pow(1 - local, 3); // ease-out cubic
    const ty = startY * (1 - eased);
    return {
      position: 'absolute',
      top,
      ...(left  !== undefined ? { left }  : {}),
      ...(right !== undefined ? { right } : {}),
      width: w,
      transform: `translateY(${ty}px) rotate(${rot}deg) scale(${0.88 + eased * 0.12})`,
      opacity: Math.min(eased * 2.6, 1),
      filter: 'drop-shadow(0 24px 50px rgba(0,0,0,0.88))',
      zIndex: 5,
      pointerEvents: 'none',
    };
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 px-5 md:py-[110px] md:px-10 bg-[#070B14] relative overflow-hidden"
    >
      {/* Glow de fondo */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          opacity: revealP * 0.7,
          background: 'radial-gradient(ellipse 70% 55% at 50% 50%, rgba(197,37,26,0.13) 0%, transparent 70%)',
        }}
      />

      {/* Gradiente fusión top */}
      <div
        className="absolute top-0 inset-x-0 z-10 pointer-events-none"
        style={{ height: '140px', background: 'linear-gradient(to bottom, #070B14 0%, transparent 100%)' }}
      />
      {/* Gradiente fusión bottom */}
      <div
        className="absolute bottom-0 inset-x-0 z-10 pointer-events-none"
        style={{ height: '140px', background: 'linear-gradient(to top, #070B14 0%, transparent 100%)' }}
      />

      {/* ── Lluvia izquierda ── */}
      {leftAssets.map((asset, i) => (
        <img
          key={`rain-l-${i}`}
          src={asset.url}
          alt={asset.alt}
          className="hidden lg:block select-none"
          style={getRainStyle(asset)}
        />
      ))}

      {/* ── Lluvia derecha ── */}
      {rightAssets.map((asset, i) => (
        <img
          key={`rain-r-${i}`}
          src={asset.url}
          alt={asset.alt}
          className="hidden lg:block select-none"
          style={getRainStyle(asset)}
        />
      ))}

      {/* ── Contenido central ── */}
      <div
        className="relative z-20 max-w-6xl mx-auto flex items-center justify-center"
        style={{
          opacity: revealP,
          transform: `translateY(${(1 - revealP) * 36}px)`,
        }}
      >
        <div className="flex-1 text-center max-w-[580px] mx-auto">
          <span className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#C5251A]">
            Última oportunidad
          </span>

          <h2
            className="font-display text-[#EDE0C4] leading-[0.92] mt-4"
            style={{ fontSize: 'clamp(38px, 5.5vw, 64px)' }}
          >
            NO ES FALTA<br />
            <span className="text-[#8A9BB0]">DE ESFUERZO.</span>
          </h2>

          <h2
            className="font-display text-[#EDE0C4] leading-[0.92] mt-1"
            style={{ fontSize: 'clamp(38px, 5.5vw, 64px)' }}
          >
            ES FALTA DE<br />INFORMACIÓN.
          </h2>

          <p className="font-body text-[15px] text-[#8A9BB0] leading-[1.75] mt-6 max-w-[460px] mx-auto">
            Las técnicas de este pack se usan cada día en oficinas, relaciones
            y negociaciones. La diferencia entre quien gana y quien aguanta
            es que uno las conoce. Tú ya puedes saberlas.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <a
              href="https://gumroad.com/PLACEHOLDER_FINAL"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer btn-cta-pulse bg-gradient-to-r from-[#D4650A] via-[#CF4F0C] to-[#B8200E] text-white font-sub text-[16px] uppercase tracking-[0.12em] font-bold px-[44px] py-[18px] rounded-[5px] hover:brightness-110 hover:scale-[1.02] transition-all duration-200 flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <span>Quiero El Juego Completo</span>
              <ArrowRight size={18} className="flex-shrink-0" />
            </a>
            <span className="font-body text-[12px] text-[#8A9BB0]/45 tracking-wide">
              $16 USD · Acceso inmediato · 3 ebooks en PDF
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "¿Cómo hago la compra?",
      a: "Al hacer clic en el botón de compra serás redirigido a Gumroad. Completas el pago con cualquier tarjeta de crédito o débito, ingresas tu correo y recibes los 3 ebooks directamente en tu bandeja de entrada."
    },
    {
      q: "¿En qué formato llega el contenido?",
      a: "Los 3 ebooks llegan en formato PDF directamente a tu correo. Puedes leerlos desde cualquier dispositivo — teléfono, tablet o computadora."
    },
    {
      q: "¿Es un solo archivo o tres separados?",
      a: "Son 3 archivos separados para que la descarga sea más rápida y fácil. Cada ebook tiene su propio PDF."
    },
    {
      q: "¿Puedo leerlos cuando quiera después de comprarlos?",
      a: "Sí. Una vez descargados quedan guardados en tu dispositivo. Los puedes leer las veces que quieras, sin límite de tiempo ni conexión a internet."
    }
  ];

  return (
    <section id="faq" className="py-20 px-5 md:py-[120px] md:px-10 bg-[#070B14]">
      <div className="max-w-[700px] mx-auto">
        <FadeIn className="text-center mb-[48px]">
          <span className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#D4650A]">
            Preguntas
          </span>
          <h2 className="font-display text-[52px] text-[#EDE0C4] mt-2 leading-none">
            Lo más frecuente
          </h2>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="flex flex-col">
            {faqs.map((faq, idx) => (
              <FAQItem 
                key={idx} 
                question={faq.q} 
                answer={faq.a} 
                isOpen={openIndex === idx}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const EmailCapture = () => {
  return (
    <section id="email" className="py-16 px-5 md:py-20 md:px-10 bg-[#0F1623] text-center">
      <FadeIn>
        <h2 className="font-display text-[36px] text-[#EDE0C4] leading-none">
          Quédate en el juego
        </h2>
        <p className="font-sub text-[14px] uppercase tracking-[0.08em] text-[#8A9BB0] mt-[8px]">
          Contenido exclusivo directo a tu correo.
        </p>
        
        <form className="max-w-[380px] mx-auto mt-[32px]" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="tu@correo.com" 
            required
            className="w-full bg-[#070B14] border border-[#8A9BB0]/20 text-[#EDE0C4] px-[18px] py-[14px] rounded-[4px] font-body text-[14px] placeholder:text-[#8A9BB0] focus:outline-none focus:border-[#D4650A]/50 transition-colors"
          />
          <button 
            type="submit" 
            className="w-full mt-[12px] bg-transparent border border-[#D4650A]/35 text-[#D4650A] font-sub text-[14px] uppercase tracking-[0.1em] font-medium py-[14px] rounded-[4px] transition-colors hover:bg-[#D4650A]/10"
          >
            Suscribirme
          </button>
          <div className="font-body text-[11px] text-[#8A9BB0]/35 mt-[10px]">
            Sin spam. Solo contenido real.
          </div>
        </form>
      </FadeIn>
    </section>
  );
};

const TikTokIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
  </svg>
);

const InstagramIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-[#070B14] border-t border-[#8A9BB0]/10">

      {/* Social CTA Block */}
      <div className="py-16 px-5 md:py-20 md:px-10 text-center">
        <p className="font-sub text-[11px] uppercase tracking-[0.3em] text-[#8A9BB0] mb-3">
          Contenido gratuito cada semana
        </p>
        <h2 className="font-display text-[#EDE0C4] leading-none mb-10" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
          SÍGUENOS EN REDES
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-[560px] mx-auto">

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@juegodelpoder?_r=1&_t=ZS-96CQBqW12ea"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex-1 flex items-center gap-4 bg-[#0F1623] border border-[#8A9BB0]/12 rounded-[10px] px-6 py-5 cursor-pointer transition-all duration-300 hover:border-white/30 hover:bg-[#152238]"
          >
            <div className="flex-shrink-0 w-[52px] h-[52px] rounded-[10px] bg-[#070B14] border border-[#8A9BB0]/10 flex items-center justify-center transition-all duration-300 group-hover:border-white/20" style={{ color: '#fff' }}>
              <TikTokIcon size={24} />
            </div>
            <div className="text-left">
              <div className="font-sub text-[15px] font-medium text-[#EDE0C4] tracking-[0.03em]">TikTok</div>
              <div className="font-body text-[12px] text-[#8A9BB0] mt-[2px]">@juegodelpoder · +90K</div>
            </div>
            <div className="ml-auto text-[#8A9BB0]/40 group-hover:text-[#8A9BB0] transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/juegodelpoderjs?igsh=ejc5b2s4emIycnRw&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex-1 flex items-center gap-4 bg-[#0F1623] border border-[#8A9BB0]/12 rounded-[10px] px-6 py-5 cursor-pointer transition-all duration-300 hover:border-[#D4650A]/40 hover:bg-[#152238]"
          >
            <div
              className="flex-shrink-0 w-[52px] h-[52px] rounded-[10px] flex items-center justify-center transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #833AB4, #FD1D1D, #F77737)',
                color: '#fff'
              }}
            >
              <InstagramIcon size={24} />
            </div>
            <div className="text-left">
              <div className="font-sub text-[15px] font-medium text-[#EDE0C4] tracking-[0.03em]">Instagram</div>
              <div className="font-body text-[12px] text-[#8A9BB0] mt-[2px]">@juegodelpoderjs</div>
            </div>
            <div className="ml-auto text-[#8A9BB0]/40 group-hover:text-[#D4650A]/70 transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </div>
          </a>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#8A9BB0]/8 py-6 px-5 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="font-body text-[11px] text-[#8A9BB0]/35">
            @juegodelpoder · SJ Media
          </div>
          <div className="flex gap-5 font-body text-[11px] text-[#8A9BB0]/50">
            <a href="#" className="hover:text-[#8A9BB0] transition-colors duration-200">Términos</a>
            <a href="#" className="hover:text-[#8A9BB0] transition-colors duration-200">Privacidad</a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#070B14] text-[#E8ECF2] font-body selection:bg-[#C5251A] selection:text-white">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500&family=Oswald:wght@400;500;600&display=swap');
        
        html { scroll-behavior: smooth; }
        
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: #070B14;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(138, 155, 176, 0.2);
          border-radius: 2px;
        }
        
        .font-display { font-family: 'Bebas Neue', sans-serif; }
        .font-sub { font-family: 'Oswald', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }

        @keyframes marquee-vertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-marquee-vertical {
          animation: marquee-vertical linear infinite;
          will-change: transform;
        }

        @keyframes bounce-custom {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        .animate-bounce-custom {
          animation: bounce-custom 1.8s infinite;
        }

        /* Estilos Core para AutomatedGlowCard */
        [data-glow]::before,
        [data-glow]::after {
          pointer-events: none;
          content: "";
          position: absolute;
          inset: calc(var(--border-size) * -1);
          border: var(--border-size) solid transparent;
          border-radius: calc(var(--radius) * 1px);
          background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
          background-repeat: no-repeat;
          background-position: 50% 50%;
          -webkit-mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
          mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
          -webkit-mask-clip: padding-box, border-box;
          mask-clip: padding-box, border-box;
          -webkit-mask-composite: source-in;
          mask-composite: intersect;
        }

        [data-glow]::before {
          background-image: radial-gradient(
            calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
            calc(var(--x, 0) * 1px)
            calc(var(--y, 0) * 1px),
            hsl(var(--hue, 4) 77% 44% / 1), transparent 100%
          );
          filter: brightness(1.5);
        }

        [data-glow]::after {
          background-image: radial-gradient(
            calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
            calc(var(--x, 0) * 1px)
            calc(var(--y, 0) * 1px),
            hsl(0 100% 100% / 0.4), transparent 100%
          );
        }

        [data-glow] > .glow-inner {
          position: absolute;
          inset: 0;
          will-change: filter;
          opacity: var(--outer, 1);
          border-radius: calc(var(--radius) * 1px);
          border-width: calc(var(--border-size) * 20);
          filter: blur(calc(var(--border-size) * 10));
          background: none;
          pointer-events: none;
          border: none;
        }

        [data-glow] > .glow-inner::before {
          inset: -10px;
          border-width: 10px;
        }

        @keyframes cta-glow-pulse {
          0%, 100% { box-shadow: 0 0 28px rgba(212,101,10,0.55), 0 4px 20px rgba(184,32,14,0.25), inset 0 1px 0 rgba(255,255,255,0.08); }
          50%       { box-shadow: 0 0 56px rgba(212,101,10,0.9),  0 4px 36px rgba(184,32,14,0.5),  inset 0 1px 0 rgba(255,255,255,0.12); }
        }
        .btn-cta-pulse { animation: cta-glow-pulse 2.6s ease-in-out infinite; }

        @keyframes btn-shimmer {
          0%   { left: -65%; }
          100% { left: 130%; }
        }
        .btn-shimmer { position: relative; overflow: hidden; }
        .btn-shimmer::before {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          left: -65%;
          width: 45%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
          transform: skewX(-14deg);
          animation: btn-shimmer 3.8s ease-in-out infinite 1s;
          pointer-events: none;
        }
      `}} />
      
      <Navbar />
      <Hero />
      <SectionDivider />
      <ProblemaStack />
      <SectionDivider />
      <Pack />
      <SectionDivider />
      <SocialProof />
      <SectionDivider />
      <FinalCTA />
      <SectionDivider />
      <FAQ />
      <SectionDivider />
      <EmailCapture />
      <SectionDivider />
      <Footer />
    </div>
  );
}