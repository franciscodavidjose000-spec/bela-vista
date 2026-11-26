import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users } from 'lucide-react';
import { EVENT_NIGHTS } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

interface EventsSectionProps {
  onRequestPrivateEvent: (note: string, zoneId: string) => void;
}

export function EventsSection({ onRequestPrivateEvent }: EventsSectionProps) {
  const [selectedEventId, setSelectedEventId] = useState(EVENT_NIGHTS[0].id);
  const activeEvent =
    EVENT_NIGHTS.find((ev) => ev.id === selectedEventId) ?? EVENT_NIGHTS[0];

  return (
    <section id="agenda" className="border-t border-[#F5F2EB]/10 bg-[#0F1217] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Real Event Poster / Photo Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#13161C] lg:col-span-6"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <ResilientImage
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  fallbackTitle={activeEvent.title}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/50 to-transparent"
            />

            <div className="relative z-10 p-6 sm:p-8">
              <p className="text-xs font-medium text-[#E89D2C]">
                {activeEvent.day} · {activeEvent.hours}
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-tight text-[#F5F2EB]">
                {activeEvent.title}
              </h2>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#F5F2EB]/85">
                {activeEvent.description}
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onRequestPrivateEvent(
                      `Reserva para ${activeEvent.title} / jantar de grupo`,
                      'deck-vip'
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#F5F2EB]/25 bg-[#0B0D10]/75 px-4 py-2.5 text-sm font-medium text-[#F5F2EB] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                >
                  <Users className="h-4 w-4 text-[#E89D2C]" aria-hidden="true" />
                  <span>Reservar Mesa ou Grupo</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Weekly Agenda Selector */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {EVENT_NIGHTS.map((event, idx) => {
              const isSelected = event.id === selectedEventId;
              return (
                <motion.button
                  key={event.id}
                  type="button"
                  onClick={() => setSelectedEventId(event.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-1 flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#E89D2C] bg-[#161A22]'
                      : 'border-[#F5F2EB]/10 bg-[#13161C] hover:border-[#F5F2EB]/25'
                  }`}
                >
                  <div className="w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 text-[#E89D2C]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{event.day}</span>
                        <span aria-hidden="true" className="text-[#F5F2EB]/25">·</span>
                        <span className="tabular-nums text-[#F5F2EB]/80">{event.hours}</span>
                      </span>
                      <span className="text-[#A9A49A]">{event.zone}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F5F2EB]">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#F5F2EB]/75">
                      {event.artistOrFormat}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9A49A]">
                      {event.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
