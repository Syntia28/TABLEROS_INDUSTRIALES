'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Maximize2,
  ShieldCheck,
  CheckCircle2,
  Pause,
  Play,
  X,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';

interface TableroSlide {
  id: string;
  file: string;
  number: number;
  title: string;
  category: string;
  highlight: string;
  specs: string[];
}

const CATALOG_TEMPLATES = [
  {
    title: 'Tablero de Distribución General (TGD)',
    category: 'Distribución & Potencia',
    highlight: 'Barras de cobre electrolítico 99.9% y protecciones caja moldeada.',
    specs: ['IEC 61439', 'IP54 / IP65', 'Entrega a medida'],
  },
  {
    title: 'Tablero de Fuerza y Arranque de Motores',
    category: 'Fuerza & Potencia',
    highlight: 'Maniobra segura para cargas industriales de alta demanda.',
    specs: ['VFD / Soft Starter', 'Protección Térmica', 'Cableado EPLAN'],
  },
  {
    title: 'Tablero de Control Industrial de Procesos',
    category: 'Control & Maniobra',
    highlight: 'Lógica cableada ordenada con borneras numeradas y señalización LED.',
    specs: ['Control 24VDC', 'Marcación Integral', 'Pruebas FAT'],
  },
  {
    title: 'Tablero de Automatización PLC & HMI',
    category: 'Automatización',
    highlight: 'Control inteligente con PLCs y pantallas táctiles industriales.',
    specs: ['Siemens / Schneider', 'Profinet / Modbus', 'SCADA Ready'],
  },
  {
    title: 'Centro de Control de Motores (CCM)',
    category: 'Potencia Industrial',
    highlight: 'Gabinete autosoportado diseñado para operación continua en planta.',
    specs: ['Alta Capacidad', 'Cobre Certificado', 'Pintura Epóxica'],
  },
  {
    title: 'Tablero de Transferencia Automática (TTA)',
    category: 'Respaldo de Energía',
    highlight: 'Conmutación automática confiable para grupos electrógenos.',
    specs: ['Cero Paradas', 'Enclavamiento Seguro', 'Soporte 24/7'],
  },
  {
    title: 'Tablero para Bombeo y Presión Constante',
    category: 'Sistemas Especiales',
    highlight: 'Alternancia automática y control PID para electrobombas.',
    specs: ['Sensores 4-20mA', 'Ahorro Energético', 'Protección IP65'],
  },
  {
    title: 'Banco de Condensadores Automático',
    category: 'Eficiencia Energética',
    highlight: 'Corrección del factor de potencia para reducir costos eléctricos.',
    specs: ['Pasos Automáticos', 'Filtros de Armónicos', 'Norma IEC'],
  },
];

const tableroSlides: TableroSlide[] = Array.from({ length: 38 }, (_, i) => {
  const num = i + 1;
  const tpl = CATALOG_TEMPLATES[i % CATALOG_TEMPLATES.length];
  return {
    id: `tablero-${num}`,
    file: `tablero-${num}.png`,
    number: num,
    title: `${tpl.title} #${String(num).padStart(2, '0')}`,
    category: tpl.category,
    highlight: tpl.highlight,
    specs: tpl.specs,
  };
});

export function TablerosCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToSlide = useCallback((index: number) => {
    const container = trackRef.current;
    if (!container) return;

    const clamped = ((index % tableroSlides.length) + tableroSlides.length) % tableroSlides.length;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
    setActiveIndex(clamped);
  }, []);

  const handleNext = useCallback(() => {
    scrollToSlide(activeIndex + 1);
  }, [activeIndex, scrollToSlide]);

  const handlePrev = useCallback(() => {
    scrollToSlide(activeIndex - 1);
  }, [activeIndex, scrollToSlide]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || lightboxIndex !== null) return;
    const timer = setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, lightboxIndex, activeIndex, scrollToSlide]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % tableroSlides.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + tableroSlides.length) % tableroSlides.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container || container.children.length === 0) return;

    const scrollLeft = container.scrollLeft;
    let closest = 0;
    let minDist = Infinity;

    for (let i = 0; i < container.children.length; i++) {
      const child = container.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  const buildWhatsappUrl = (slide: TableroSlide) =>
    `https://wa.me/51979798186?text=${encodeURIComponent(
      `Hola, deseo cotizar un tablero similar al modelo ${slide.title} (${slide.file}) que vi en su web.`
    )}`;

  return (
    <section
      id="galeria-venta"
      className="relative py-20 sm:py-24 bg-slate-950/90 overflow-hidden border-t border-cyan-500/15"
    >
      {/* Fondo sutil */}
      <div className="absolute inset-0 tech-grid-dots opacity-15 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabecera Comercial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-bold tracking-widest text-cyan-300 uppercase mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Fabricación a Medida &amp; Stock para Proyectos
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight"
            >
              Tableros Listos para{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                Impulsar tu Operación
              </span>
            </motion.h2>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Explora nuestros tableros eléctricos fabricados en Lima bajo norma IEC 61439 con marcas líderes (Schneider, Siemens, ABB). Elige el modelo ideal y solicita tu cotización inmediata.
            </p>
          </div>

          {/* Controles del Carrusel + CTA Rápido */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-cyan-300">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">{tableroSlides.length}</span>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
              title={isAutoPlaying ? 'Pausar carrusel' : 'Reanudar carrusel'}
              aria-label={isAutoPlaying ? 'Pausar carrusel' : 'Reanudar carrusel'}
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-500/20 border border-slate-800 hover:border-cyan-400/50 text-white transition-all cursor-pointer"
              title="Tablero anterior"
              aria-label="Tablero anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-500/20 border border-slate-800 hover:border-cyan-400/50 text-white transition-all cursor-pointer"
              title="Siguiente tablero"
              aria-label="Siguiente tablero"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pista Deslizable del Carrusel */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
        >
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-4"
          >
            {tableroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className="snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-[32%] flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/75 backdrop-blur-md overflow-hidden group hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(0,240,255,0.14)] transition-all duration-300"
              >
                {/* Imagen del Tablero */}
                <div
                  onClick={() => setLightboxIndex(index)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 cursor-pointer"
                >
                  <Image
                    src={`/FOTO DE TABLEROS/${slide.file}`}
                    alt={`${slide.title} - Fabricación A.I. Tableros Industriales`}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 48vw, 32vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 backdrop-blur-md">
                      {slide.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                      COTIZABLE
                    </span>
                  </div>

                  {/* Botón Ampliar */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(index);
                    }}
                    className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 border border-white/15 text-[11px] font-bold transition-colors cursor-pointer backdrop-blur-md"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Ampliar
                  </button>
                </div>

                {/* Contenido Comercial */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      onClick={() => setLightboxIndex(index)}
                      className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer leading-snug mb-2"
                    >
                      {slide.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {slide.highlight}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {slide.specs.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300"
                        >
                          <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Botón Directo de Venta */}
                  <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                    <a
                      href={buildWhatsappUrl(slide)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Cotizar Este Tablero
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Franja de Conversión B2B */}
        <div className="mt-10 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-slate-900/90 via-cyan-950/30 to-slate-900/90 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                ¿Necesitas un tablero fabricado según tus planos o requerimientos?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Cotización rápida en Lima y todo el Perú con asesoría de ingeniería y garantía certificada.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all"
            >
              Solicitar Cotización
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/productos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-cyan-400/30 text-cyan-300 font-bold text-sm transition-all"
            >
              Ver Catálogo (38)
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox para inspección detallada */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 md:p-8 select-none"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl flex items-center justify-between pb-4 border-b border-white/10"
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                  MODELO {lightboxIndex + 1} DE {tableroSlides.length}
                </span>
                <span className="hidden sm:inline text-slate-300 text-sm font-medium">
                  {tableroSlides[lightboxIndex].category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-red-500/20 border border-white/20 hover:border-red-400/40 text-slate-300 hover:text-red-400 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Cerrar visor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + tableroSlides.length) % tableroSlides.length
                  );
                }}
                className="absolute left-2 md:left-4 z-20 p-3.5 rounded-full bg-slate-900/80 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-400 text-white transition-all cursor-pointer"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl h-[58vh] md:h-[65vh] rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-[0_0_50px_rgba(0,240,255,0.2)]"
              >
                <Image
                  src={`/FOTO DE TABLEROS/${tableroSlides[lightboxIndex].file}`}
                  alt={tableroSlides[lightboxIndex].title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 768px"
                  className="object-contain p-2"
                />
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % tableroSlides.length
                  );
                }}
                className="absolute right-2 md:right-4 z-20 p-3.5 rounded-full bg-slate-900/80 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-400 text-white transition-all cursor-pointer"
                aria-label="Siguiente imagen"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-slate-900/90 border border-white/10 rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-white text-lg font-bold">
                  {tableroSlides[lightboxIndex].title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  {tableroSlides[lightboxIndex].highlight}
                </p>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {tableroSlides[lightboxIndex].specs.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                    >
                      <ShieldCheck className="w-3 h-3 text-cyan-400" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={buildWhatsappUrl(tableroSlides[lightboxIndex])}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-white text-sm font-bold shadow-lg shadow-cyan-500/25 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Cotizar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

