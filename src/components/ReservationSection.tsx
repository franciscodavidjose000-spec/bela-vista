import { useState, useMemo, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Copy,
  Check,
  Minus,
  Plus,
  AlertCircle,
  Trash2,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  CONTACT_INFO,
  DINING_ZONES,
  MENU_ITEMS,
  formatAoa,
} from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

interface ReservationSectionProps {
  selectedZoneId: string;
  onZoneChange: (zoneId: string) => void;
  selectedTimeSlot: string;
  onTimeSlotChange: (slot: string) => void;
  prefilledNotes: string;
  onNotesChange: (notes: string) => void;
  selections: Record<string, number>;
  onClearSelectionItem: (itemId: string) => void;
  onClearAllSelections: () => void;
}

type ServiceModality = 'local' | 'takeaway' | 'entrega';

const MODALITY_OPTIONS: { id: ServiceModality; label: string }[] = [
  { id: 'local', label: 'Consumo no Local' },
  { id: 'takeaway', label: 'Take-away' },
  { id: 'entrega', label: 'Entrega ao Domicílio' },
];

const TIME_SLOTS = ['09:30', '12:30', '14:00', '17:30', '19:30', '21:00'];

function getDefaultDate(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function ReservationSection({
  selectedZoneId,
  onZoneChange,
  selectedTimeSlot,
  onTimeSlotChange,
  prefilledNotes,
  onNotesChange,
  selections,
  onClearSelectionItem,
  onClearAllSelections,
}: ReservationSectionProps) {
  const [modality, setModality] = useState<ServiceModality>('local');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [guests, setGuests] = useState(4);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const selectedZone = useMemo(
    () => DINING_ZONES.find((z) => z.id === selectedZoneId) ?? DINING_ZONES[0],
    [selectedZoneId]
  );

  const attachedItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => (selections[item.id] || 0) > 0).map((item) => ({
      item,
      qty: selections[item.id],
    }));
  }, [selections]);

  const estimatedTotal = useMemo(() => {
    return attachedItems.reduce(
      (sum, entry) => sum + (entry.item.priceAoa ?? 0) * entry.qty,
      0
    );
  }, [attachedItems]);

  const handleZonePick = (zoneId: string) => {
    onZoneChange(zoneId);
    const zone = DINING_ZONES.find((z) => z.id === zoneId);
    if (zone) {
      setGuests((prev) => Math.min(Math.max(prev, zone.minGuests), zone.maxGuests));
    }
  };

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Indique o seu nome completo.';
    }

    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (cleanPhone.length < 9) {
      nextErrors.phone = 'Indique um número de telefone válido (ex: +244 921 003 838).';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Formato de e-mail inválido.';
    }

    if (modality === 'entrega' && deliveryAddress.trim().length < 5) {
      nextErrors.deliveryAddress = 'Indique a morada no Soyo para entrega ao domicílio.';
    }

    if (!date) {
      nextErrors.date = 'Selecione a data pretendida.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `BV-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(code);
  };

  const modalityLabel =
    MODALITY_OPTIONS.find((m) => m.id === modality)?.label ?? 'Consumo no Local';

  const handleCopyTicket = async () => {
    if (!bookingCode) return;
    const summaryLines = [
      `Pedido Bela Vista River Club (${bookingCode})`,
      `Modalidade: ${modalityLabel}`,
      `Nome: ${fullName}`,
      `Telefone: ${phone}`,
      modality === 'local'
        ? `Zona: ${selectedZone.name} (${guests} pessoas)`
        : modality === 'entrega'
        ? `Morada de entrega: ${deliveryAddress}`
        : `Levantamento na Rua da Escola, n.º 17`,
      `Data e Hora: ${date} às ${selectedTimeSlot}`,
    ];
    if (attachedItems.length > 0) {
      summaryLines.push(
        `Itens: ${attachedItems.map((e) => `${e.qty}x ${e.item.name}`).join(', ')}${
          estimatedTotal > 0 ? ` (${formatAoa(estimatedTotal)})` : ''
        }`
      );
    }
    if (prefilledNotes.trim()) {
      summaryLines.push(`Observações: ${prefilledNotes.trim()}`);
    }

    try {
      await navigator.clipboard.writeText(summaryLines.join('\n'));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section id="reservas" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Contacts, Location & Zone Picker */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#E89D2C]">Reservas & Pedidos · Baixa do Soyo</p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#F5F2EB]">
            Reserve a sua mesa ou peça para levar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A9A49A] sm:text-base">
            Atendimento presencial na Baixa do Soyo, pedidos de take-away e entregas ao domicílio. Também atendemos diretamente pelos nossos contactos telefónicos.
          </p>

          {/* Direct Contact Info Box */}
          <div className="mt-6 space-y-3 rounded-xl border border-[#F5F2EB]/10 bg-[#13161C] p-5">
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E89D2C]" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F5F2EB]">{CONTACT_INFO.address}</p>
                <p className="text-xs text-[#A9A49A] tabular-nums">{CONTACT_INFO.locationCode}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#F5F2EB]/8 pt-3 text-sm">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E89D2C]" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                {CONTACT_INFO.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s+/g, '')}`}
                    className="font-medium text-[#F5F2EB] transition-colors hover:text-[#E89D2C]"
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Zones when Dine-in is selected */}
          {modality === 'local' && (
            <div className="mt-6 space-y-3" role="radiogroup" aria-label="Escolha o ambiente">
              {DINING_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleZonePick(zone.id)}
                    className={`flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#E89D2C] cursor-pointer ${
                      isSelected
                        ? 'border-[#E89D2C] bg-[#161A22]'
                        : 'border-[#F5F2EB]/10 bg-[#13161C] hover:border-[#F5F2EB]/25'
                    }`}
                  >
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#F5F2EB]/10 bg-[#0B0D10]">
                      <ResilientImage
                        src={zone.image}
                        alt={zone.name}
                        fallbackTitle={zone.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-display text-base font-semibold text-[#F5F2EB] sm:text-lg">
                          {zone.name}
                        </span>
                        <span
                          className={`text-xs font-medium tabular-nums shrink-0 ${
                            isSelected ? 'text-[#E89D2C]' : 'text-[#A9A49A]'
                          }`}
                        >
                          {zone.capacityRange}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#A9A49A]">
                        <span>{zone.viewType}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#F5F2EB]/25">·</span>
                        <span>{zone.ambiance}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Form or Confirmation Ticket */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#F5F2EB]/12 bg-[#13161C] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {bookingCode ? (
                <motion.div
                  key="ticket"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3.5 border-b border-[#F5F2EB]/10 pb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E89D2C]/15 text-[#E89D2C]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#E89D2C] tabular-nums">
                        Pedido Registado · Referência {bookingCode}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
                        {modality === 'local'
                          ? `Mesa pré-reservada para ${fullName}`
                          : `Pedido de ${modalityLabel} para ${fullName}`}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#A9A49A]">
                        A nossa equipa confirmará pelo contacto {phone} (ou ligue para +244 921 003 838).
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                      <dt className="text-xs text-[#A9A49A]">Modalidade</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#F5F2EB]">
                        {modalityLabel}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                      <dt className="text-xs text-[#A9A49A]">Data & Horário</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#F5F2EB] tabular-nums">
                        {date} às {selectedTimeSlot}
                      </dd>
                    </div>
                    {modality === 'local' ? (
                      <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                        <dt className="text-xs text-[#A9A49A]">Zona & Convidados</dt>
                        <dd className="mt-1 text-sm font-semibold text-[#F5F2EB] tabular-nums">
                          {selectedZone.name} · {guests} {guests === 1 ? 'pessoa' : 'pessoas'}
                        </dd>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                        <dt className="text-xs text-[#A9A49A]">
                          {modality === 'entrega' ? 'Morada no Soyo' : 'Local de Levantamento'}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold text-[#F5F2EB]">
                          {modality === 'entrega' ? deliveryAddress : CONTACT_INFO.address}
                        </dd>
                      </div>
                    )}
                    <div className="rounded-xl border border-[#F5F2EB]/8 bg-[#0B0D10]/70 p-4">
                      <dt className="text-xs text-[#A9A49A]">Contacto do Cliente</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#F5F2EB] tabular-nums">
                        {phone}
                      </dd>
                    </div>
                  </dl>

                  {attachedItems.length > 0 && (
                    <div className="rounded-xl border border-[#E89D2C]/30 bg-[#0B0D10]/70 p-4">
                      <p className="text-xs font-medium text-[#E89D2C]">
                        Itens da Carta Selecionados
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-[#F5F2EB]/85">
                        {attachedItems.map(({ item, qty }) => (
                          <li key={item.id} className="flex justify-between gap-4 tabular-nums">
                            <span>
                              {qty}x {item.name}
                            </span>
                            <span className="text-[#A9A49A]">
                              {typeof item.priceAoa === 'number'
                                ? formatAoa(item.priceAoa * qty)
                                : item.priceLabel || 'Prato do Dia'}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyTicket}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E89D2C] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F2AE44] cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Detalhes Copiados</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar Resumo</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookingCode(null)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#F5F2EB]/15 px-5 py-2.5 text-sm font-medium text-[#F5F2EB] whitespace-nowrap shrink-0 transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                    >
                      Alterar ou Novo Pedido
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={validateAndSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Service Modality Segmented Control */}
                  <div>
                    <span className="block text-xs font-medium text-[#F5F2EB]/85">
                      Modalidade de Serviço
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 rounded-xl border border-[#F5F2EB]/10 bg-[#0B0D10] p-1.5 sm:grid-cols-3">
                      {MODALITY_OPTIONS.map((option) => {
                        const active = modality === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setModality(option.id)}
                            className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#E89D2C] text-[#0B0D10]'
                                : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date & Guests / Delivery Address */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reserve-date"
                        className="block text-xs font-medium text-[#F5F2EB]/85"
                      >
                        Data
                      </label>
                      <input
                        id="reserve-date"
                        type="date"
                        min={getDefaultDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-3.5 text-sm text-[#F5F2EB] tabular-nums focus:border-[#E89D2C] focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    {modality === 'local' ? (
                      <div>
                        <span className="block text-xs font-medium text-[#F5F2EB]/85">
                          Número de Pessoas
                        </span>
                        <div className="mt-2 flex min-h-[44px] items-center justify-between rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-2">
                          <button
                            type="button"
                            aria-label="Diminuir número de pessoas"
                            onClick={() =>
                              setGuests((g) => Math.max(selectedZone.minGuests, g - 1))
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-md text-[#F5F2EB] transition-colors hover:bg-[#191D25] cursor-pointer"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="text-sm font-semibold text-[#F5F2EB] tabular-nums">
                            {guests} {guests === 1 ? 'Pessoa' : 'Pessoas'}
                          </span>
                          <button
                            type="button"
                            aria-label="Aumentar número de pessoas"
                            onClick={() =>
                              setGuests((g) => Math.min(selectedZone.maxGuests, g + 1))
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-md text-[#F5F2EB] transition-colors hover:bg-[#191D25] cursor-pointer"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ) : modality === 'entrega' ? (
                      <div>
                        <label
                          htmlFor="delivery-address"
                          className="block text-xs font-medium text-[#F5F2EB]/85"
                        >
                          Morada no Soyo para Entrega
                        </label>
                        <input
                          id="delivery-address"
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Bairro, rua e referência..."
                          className="mt-2 min-h-[44px] w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#A9A49A]/60 focus:border-[#E89D2C] focus:outline-none"
                        />
                        {errors.deliveryAddress && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.deliveryAddress}</span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col justify-end">
                        <div className="rounded-lg border border-[#F5F2EB]/10 bg-[#0B0D10] px-3.5 py-2.5 text-xs text-[#A9A49A]">
                          Levantamento no balcão: <strong className="text-[#F5F2EB]">Rua da Escola, n.º 17</strong>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="block text-xs font-medium text-[#F5F2EB]/85">
                      Horário Preferido
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => onTimeSlotChange(slot)}
                            className={`min-h-[40px] rounded-lg border px-2 py-2 text-xs font-semibold tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'border-[#E89D2C] bg-[#E89D2C] text-[#0B0D10]'
                                : 'border-[#F5F2EB]/12 bg-[#0B0D10] text-[#F5F2EB]/85 hover:border-[#F5F2EB]/35'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reserve-name"
                        className="block text-xs font-medium text-[#F5F2EB]/85"
                      >
                        Nome Completo
                      </label>
                      <input
                        id="reserve-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex: António Domingos"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#A9A49A]/60 focus:border-[#E89D2C] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-phone"
                        className="block text-xs font-medium text-[#F5F2EB]/85"
                      >
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="reserve-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+244 921 003 838"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-3.5 text-sm text-[#F5F2EB] tabular-nums placeholder:text-[#A9A49A]/60 focus:border-[#E89D2C] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-email"
                      className="block text-xs font-medium text-[#F5F2EB]/85"
                    >
                      E-mail (Opcional)
                    </label>
                    <input
                      id="reserve-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@empresa.ao"
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] px-3.5 text-sm text-[#F5F2EB] placeholder:text-[#A9A49A]/60 focus:border-[#E89D2C] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Attached Pre-selected Menu Items */}
                  {attachedItems.length > 0 && (
                    <div className="rounded-xl border border-[#E89D2C]/35 bg-[#0B0D10]/80 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs font-medium text-[#E89D2C]">
                          Itens Selecionados da Carta
                          {estimatedTotal > 0 ? ` (${formatAoa(estimatedTotal)})` : ''}
                        </p>
                        <button
                          type="button"
                          onClick={onClearAllSelections}
                          className="text-xs text-[#A9A49A] transition-colors hover:text-[#F5F2EB] cursor-pointer"
                        >
                          Limpar tudo
                        </button>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {attachedItems.map(({ item, qty }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-3 text-xs text-[#F5F2EB]/85"
                          >
                            <span className="tabular-nums">
                              {qty}x {item.name}
                            </span>
                            <button
                              type="button"
                              aria-label={`Remover ${item.name}`}
                              onClick={() => onClearSelectionItem(item.id)}
                              className="text-[#A9A49A] transition-colors hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="reserve-notes"
                      className="block text-xs font-medium text-[#F5F2EB]/85"
                    >
                      Notas Especiais, Preferência Halal ou Alergias (Opcional)
                    </label>
                    <textarea
                      id="reserve-notes"
                      rows={3}
                      value={prefilledNotes}
                      onChange={(e) => onNotesChange(e.target.value)}
                      placeholder="Indique se pretende opção Halal, vegetariana, aniversário ou preferência de mesa..."
                      className="mt-2 w-full rounded-lg border border-[#F5F2EB]/15 bg-[#0B0D10] p-3.5 text-sm text-[#F5F2EB] placeholder:text-[#A9A49A]/60 focus:border-[#E89D2C] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#E89D2C] px-6 py-3 text-sm font-semibold text-[#0B0D10] transition-colors duration-150 hover:bg-[#F2AE44] active:scale-[0.99] cursor-pointer"
                  >
                    {modality === 'local'
                      ? 'Confirmar Pedido de Reserva'
                      : modality === 'takeaway'
                      ? 'Solicitar Pedido Take-away'
                      : 'Solicitar Entrega ao Domicílio'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
