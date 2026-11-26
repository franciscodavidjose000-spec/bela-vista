import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Music2, Sparkles } from 'lucide-react';
import { ATMOSPHERE_PHASES, type AtmospherePhase } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

interface AtmosphereSectionProps {
  onBookTimeSlot: (timeSlot: string) => void;
}

const PHASE_BOOKING_TIME: Record<AtmospherePhase['id'], string> = {
  almoco: '12:30',
  sunset: '17:30',
  noite: '19:30',
};

export function AtmosphereSection({ onBookTimeSlot }: AtmosphereSectionProps) {
  const [activePhaseId, setActivePhaseId] = useState<AtmospherePhase['id']>('sunset');
  const activePhase =
    ATMOSPHERE_PHASES.find((phase) => phase.id === activePhaseId) ?? ATMOSPHERE_PHASES[1];

  return (
    <section id="ritmo" className="border-y border-[#F5F2EB]/10 bg-[#0F1217] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E89D2C]">Ritmo do Rio</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#F5F2EB]">
              Cada hora tem uma luz e uma cadência próprias no Soyo
            </h2>
          </div>

          {/* Interactive Phase Selector */}
          <div
            role="tablist"
            aria-label="Momentos do dia no Bela Vista"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#F5F2EB]/10 bg-[#0B0D10] p-1.5"
          >
            {ATMOSPHERE_PHASES.map((phase) => {
              const isActive = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`relative min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#E89D2C] cursor-pointer sm:text-sm ${
                    isActive ? 'text-[#0B0D10]' : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="atmosphereTabHighlight"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#E89D2C]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{phase.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Ambiance Stage with Real Venue Photograph */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#13161C]">
          <motion.div
            key={activePhase.id + '-glow'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            style={{
              background: `radial-gradient(600px circle at 85% 15%, ${activePhase.accentGlow}, transparent 65%)`,
            }}
            className="pointer-events-none absolute inset-0 z-10"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 grid grid-cols-1 items-stretch lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#E89D2C]">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{activePhase.timeRange}</span>
                    <span aria-hidden="true" className="text-[#F5F2EB]/30">·</span>
                    <span className="text-[#F5F2EB]/80">{activePhase.dressNote}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
                    {activePhase.headline}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A9A49A]">
                    {activePhase.description}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#A9A49A]">
                      <Music2 className="h-4 w-4 text-[#E89D2C]" aria-hidden="true" />
                      <span>Ambiente & Som</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F2EB]">
                      {activePhase.soundscape}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#A9A49A]">
                      <Sparkles className="h-4 w-4 text-[#E89D2C]" aria-hidden="true" />
                      <span>Sugestão da Casa</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F2EB]">
                      {activePhase.signatureItem}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onBookTimeSlot(PHASE_BOOKING_TIME[activePhase.id])}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E89D2C] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2AE44] cursor-pointer"
                  >
                    Reservar para este Horário ({PHASE_BOOKING_TIME[activePhase.id]})
                  </button>
                </div>
              </div>

              <div className="relative min-h-[260px] lg:col-span-5">
                <ResilientImage
                  src={activePhase.image}
                  alt={activePhase.headline}
                  fallbackTitle={activePhase.label}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#13161C]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#13161C] lg:via-[#13161C]/20 lg:to-transparent"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
