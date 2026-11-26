import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowDownRight, CalendarCheck, Sun, Moon } from 'lucide-react';
import { REAL_IMAGES } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onReserveClick: () => void;
  onExploreMenuClick: () => void;
}

const RIVER_HIGHLIGHTS = [
  {
    label: 'Localização · Baixa do Soyo',
    value: 'Rua da Escola, n.º 17',
    detail: 'Código V9F7+GPM · Soyo',
  },
  {
    label: 'Horário de Funcionamento',
    value: 'Seg 09h · Ter–Dom 11h',
    detail: 'Até 22:00 (Quintas até 00:00)',
  },
  {
    label: 'Modalidades de Serviço',
    value: 'Local, Take-away & Entrega',
    detail: 'Opções Halal e Vegetarianas',
  },
  {
    label: 'Telefone & Reservas',
    value: '+244 921 003 838',
    detail: 'Alternativo: +244 938 100 413',
  },
];

export function HeroSection({ onReserveClick, onExploreMenuClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [heroMood, setHeroMood] = useState<'noite' | 'dia'>('noite');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const activeHeroImage =
    heroMood === 'noite' ? REAL_IMAGES.twilightHeroSign : REAL_IMAGES.dayPergolaSign;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative flex flex-col bg-[#0B0D10]"
    >
      {/* Full-bleed atmospheric river terrace viewport */}
      <div className="relative flex min-h-[84vh] items-end overflow-hidden pt-28 pb-16 sm:pb-20">
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 will-change-transform"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={heroMood}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.45 }}
              className="h-full w-full"
            >
              <ResilientImage
                src={activeHeroImage}
                alt={
                  heroMood === 'noite'
                    ? 'Esplanada iluminada do Bela Vista River Club ao anoitecer na Baixa do Soyo'
                    : 'Pérgola principal do Bela Vista River Club de dia com vista para o rio no Soyo'
                }
                loading="eager"
                className="h-full w-full object-cover object-center"
                fallbackTitle="Bela Vista Restaurante · River Club"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Measured contrast scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/62 to-[#0B0D10]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/92 via-[#0B0D10]/48 to-transparent"
        />

        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#E89D2C]"
            >
              <span>Bela Vista River Club</span>
              <span aria-hidden="true" className="text-[#F5F2EB]/40">·</span>
              <span className="text-[#F5F2EB]/85">Baixa do Soyo, Rua da Escola, n.º 17</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.45rem,4.8vw,4.2rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F2EB]"
            >
              Restaurante e lazer junto ao rio na Baixa do Soyo.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F2EB]/82 sm:text-lg"
            >
              Do Bife Especial e Francesinha às gambas ao alho, opções vegetarianas e cozinha Halal — desfrute da nossa esplanada voltada para o rio, peça take-away ou entrega ao domicílio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#E89D2C] px-6 py-3 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#F2AE44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Reservar Mesa</span>
              </button>

              <button
                type="button"
                onClick={onExploreMenuClick}
                className="group inline-flex min-h-[46px] items-center gap-2 px-2 py-3 text-sm font-medium text-[#F5F2EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#E89D2C] focus-visible:outline-2 focus-visible:outline-[#E89D2C] cursor-pointer"
              >
                <span>Explorar a Carta</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Interactive Day / Night Real Terrace Switch */}
          <div className="inline-flex items-center gap-1 self-start rounded-xl border border-[#F5F2EB]/15 bg-[#0B0D10]/75 p-1 backdrop-blur-md lg:self-end">
            <button
              type="button"
              onClick={() => setHeroMood('noite')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                heroMood === 'noite'
                  ? 'bg-[#E89D2C] text-[#0B0D10]'
                  : 'text-[#F5F2EB]/80 hover:text-[#F5F2EB]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>À Noite</span>
            </button>
            <button
              type="button"
              onClick={() => setHeroMood('dia')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                heroMood === 'dia'
                  ? 'bg-[#E89D2C] text-[#0B0D10]'
                  : 'text-[#F5F2EB]/80 hover:text-[#F5F2EB]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>De Dia</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-width 4-column riverside essence strip below hero */}
      <div className="border-y border-[#F5F2EB]/10 bg-[#101318]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#F5F2EB]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {RIVER_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="px-5 py-5 sm:px-7 sm:py-6"
            >
              <p className="text-xs font-medium text-[#A9A49A]">{item.label}</p>
              <p className="mt-1.5 font-display text-xl font-semibold text-[#F5F2EB] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-[#A9A49A]">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
