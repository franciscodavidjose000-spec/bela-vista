import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { EXPERIENCES, type ExperiencePillar, type MenuItem } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

interface ExperiencesBentoProps {
  onNavigateToMenu: (category: MenuItem['category']) => void;
  onSelectZoneForReservation: (zoneId: string) => void;
}

export function ExperiencesBento({
  onNavigateToMenu,
  onSelectZoneForReservation,
}: ExperiencesBentoProps) {
  const [selectedExperience, setSelectedExperience] = useState<ExperiencePillar | null>(null);

  return (
    <section id="experiencia" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 border-b border-[#F5F2EB]/10 pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#E89D2C]">A Experiência Bela Vista</p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#F5F2EB]">
            Quatro dimensões pensadas para viver o rio do meio-dia à madrugada
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#A9A49A] sm:text-base">
          Selecione qualquer espaço para conhecer os detalhes de serviço, harmonizações recomendadas e reservar o ambiente ideal.
        </p>
      </motion.div>

      {/* Asymmetric Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {EXPERIENCES.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelectedExperience(item)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#13161C] text-left transition-colors duration-200 hover:border-[#E89D2C]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E89D2C] cursor-pointer sm:min-h-[380px] ${item.spanClass}`}
          >
            <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            {/* Measured scrim for crisp 4.5:1+ contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/70 to-[#0B0D10]/20 transition-opacity duration-200 group-hover:opacity-95"
            />

            <div className="relative z-10 flex w-full flex-col gap-3 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#E89D2C]">
                  <span className="tabular-nums">{item.index}.</span>
                  <span aria-hidden="true" className="mx-2 text-[#F5F2EB]/30">·</span>
                  <span className="text-[#F5F2EB]/80">{item.subtitle}</span>
                </p>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#0B0D10]/60 text-[#F5F2EB] transition-all duration-200 group-hover:border-[#E89D2C] group-hover:bg-[#E89D2C] group-hover:text-[#0B0D10]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] sm:text-[1.75rem]">
                {item.title}
              </h3>

              <p className="max-w-xl text-sm leading-relaxed text-[#F5F2EB]/78">
                {item.summary}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Interactive Experience Detail Modal */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/85 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedExperience(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#F5F2EB]/12 bg-[#13161C] md:grid-cols-12"
            >
              <button
                type="button"
                aria-label="Fechar detalhes da experiência"
                onClick={() => setSelectedExperience(null)}
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#0B0D10]/80 text-[#F5F2EB] transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-56 md:col-span-5 md:h-auto">
                <ResilientImage
                  src={selectedExperience.image}
                  alt={selectedExperience.imageAlt}
                  fallbackTitle={selectedExperience.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#13161C] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#13161C]/60"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <p className="text-xs font-medium text-[#E89D2C]">
                    <span className="tabular-nums">{selectedExperience.index}.</span>
                    <span aria-hidden="true" className="mx-2 text-[#F5F2EB]/30">·</span>
                    <span className="text-[#A9A49A]">{selectedExperience.subtitle}</span>
                  </p>

                  <h3
                    id="experience-modal-title"
                    className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl"
                  >
                    {selectedExperience.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/82">
                    {selectedExperience.details}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#F5F2EB]/10 pt-5">
                    {selectedExperience.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#F5F2EB]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E89D2C]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const zone = selectedExperience.targetZoneId;
                      setSelectedExperience(null);
                      onSelectZoneForReservation(zone);
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#E89D2C] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F2AE44] cursor-pointer"
                  >
                    Reservar este Espaço
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedExperience.targetMenuCategory;
                      setSelectedExperience(null);
                      onNavigateToMenu(cat);
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#F5F2EB]/15 px-5 py-2.5 text-sm font-medium text-[#F5F2EB] whitespace-nowrap shrink-0 transition-colors hover:border-[#E89D2C]/60 hover:text-[#E89D2C] cursor-pointer"
                  >
                    Ver Sugestões na Carta
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
