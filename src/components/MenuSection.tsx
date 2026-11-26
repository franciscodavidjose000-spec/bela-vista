import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Search, Utensils, ArrowRight, RotateCcw } from 'lucide-react';
import { MENU_ITEMS, formatAoa, type MenuItem } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

export interface TastingSelection {
  item: MenuItem;
  quantity: number;
}

interface MenuSectionProps {
  activeCategory: MenuItem['category'] | 'todos';
  onCategoryChange: (category: MenuItem['category'] | 'todos') => void;
  selections: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onAttachToReservation: () => void;
}

const CATEGORIES: { id: MenuItem['category'] | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Toda a Carta' },
  { id: 'destaques', label: 'Destaques' },
  { id: 'grelhados', label: 'Bifes & Grelhados' },
  { id: 'tradicao', label: 'Pratos do Dia' },
  { id: 'sumos', label: 'Café & Sumos' },
  { id: 'cocktails', label: 'Bar & Shisha' },
];

const DIETARY_FILTERS: { id: 'all' | NonNullable<MenuItem['dietary']>; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'especialidade', label: 'Especialidades' },
  { id: 'halal', label: 'Halal' },
  { id: 'vegetariano', label: 'Vegetariano' },
  { id: 'sem-gluten', label: 'Sem Glúten' },
];

export function MenuSection({
  activeCategory,
  onCategoryChange,
  selections,
  onUpdateQuantity,
  onAttachToReservation,
}: MenuSectionProps) {
  const [dietaryFilter, setDietaryFilter] = useState<'all' | NonNullable<MenuItem['dietary']>>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
      const matchesDiet = dietaryFilter === 'all' || item.dietary === dietaryFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesDiet && matchesQuery;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const { totalCount, totalAmount, hasConsultationItems } = useMemo(() => {
    let count = 0;
    let amount = 0;
    let consult = false;
    for (const item of MENU_ITEMS) {
      const qty = selections[item.id] || 0;
      if (qty > 0) {
        count += qty;
        if (typeof item.priceAoa === 'number') {
          amount += qty * item.priceAoa;
        } else {
          consult = true;
        }
      }
    }
    return { totalCount: count, totalAmount: amount, hasConsultationItems: consult };
  }, [selections]);

  const resetFilters = () => {
    onCategoryChange('todos');
    setDietaryFilter('all');
    setSearchQuery('');
  };

  return (
    <section id="carta" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 border-b border-[#F5F2EB]/10 pb-8 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#E89D2C]">Carta & Pratos do Dia</p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#F5F2EB]">
            Clássicos da casa, sugestões diárias e bar tropical
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#A9A49A] sm:text-base">
          Explore os pratos do Bela Vista River Club. Pré-selecione o que pretende pedir para consumo no local, take-away ou entrega ao domicílio.
        </p>
      </motion.div>

      {/* Category Tabs + Search/Dietary Controls */}
      <div className="mt-8 flex flex-col gap-5">
        <div
          role="tablist"
          aria-label="Categorias da carta"
          className="flex items-center gap-1.5 overflow-x-auto border-b border-[#F5F2EB]/10 pb-3"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`relative min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#E89D2C] cursor-pointer ${
                  isActive ? 'text-[#0B0D10]' : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menuCategoryHighlight"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#E89D2C]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#F5F2EB]/10 bg-[#13161C] p-1">
            {DIETARY_FILTERS.map((df) => {
              const active = dietaryFilter === df.id;
              return (
                <button
                  key={df.id}
                  type="button"
                  onClick={() => setDietaryFilter(df.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5F2EB] text-[#0B0D10]'
                      : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                  }`}
                >
                  {df.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9A49A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Procurar prato, sumo ou shisha..."
              aria-label="Procurar na carta"
              className="min-h-[42px] w-full rounded-lg border border-[#F5F2EB]/12 bg-[#13161C] pl-10 pr-4 text-sm text-[#F5F2EB] placeholder:text-[#A9A49A]/70 focus:border-[#E89D2C] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#F5F2EB]/10 bg-[#13161C] px-6 py-14 text-center">
          <Utensils className="h-7 w-7 text-[#E89D2C]" aria-hidden="true" />
          <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F2EB]">
            Nenhum item corresponde à sua pesquisa
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#A9A49A]">
            Experimente limpar os filtros ou selecionar outra categoria da carta.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#F5F2EB]/15 px-4 py-2 text-sm font-medium text-[#F5F2EB] transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Mostrar Toda a Carta</span>
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qty = selections[item.id] || 0;
              const priceText =
                typeof item.priceAoa === 'number'
                  ? formatAoa(item.priceAoa)
                  : item.priceLabel || 'Prato do Dia';

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                    qty > 0
                      ? 'border-[#E89D2C]/50 bg-[#161A22]'
                      : 'border-[#F5F2EB]/10 bg-[#13161C] hover:border-[#F5F2EB]/22'
                  }`}
                >
                  <div className="flex gap-4">
                    {item.image && (
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#F5F2EB]/10 bg-[#0B0D10]">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackTitle={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-xs font-medium text-[#A9A49A]">
                          <span>{item.categoryLabel}</span>
                          {item.dietaryLabel && (
                            <>
                              <span aria-hidden="true" className="mx-1.5 text-[#F5F2EB]/25">·</span>
                              <span className="text-[#E89D2C]">{item.dietaryLabel}</span>
                            </>
                          )}
                        </p>
                        <span className="text-sm font-semibold text-[#F5F2EB] tabular-nums whitespace-nowrap shrink-0">
                          {priceText}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F2EB]">
                        {item.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#F5F2EB]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F2EB]/8 pt-4">
                    <p className="text-xs text-[#A9A49A]">{item.pairing}</p>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#F5F2EB]/15 px-3.5 py-1.5 text-xs font-semibold text-[#F5F2EB] whitespace-nowrap shrink-0 transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pré-selecionar</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-lg border border-[#E89D2C]/50 bg-[#0B0D10] p-1">
                        <button
                          type="button"
                          aria-label={`Remover uma unidade de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-[#F5F2EB] transition-colors hover:bg-[#191D25] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-sm font-semibold text-[#E89D2C] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Adicionar mais uma unidade de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-[#F5F2EB] transition-colors hover:bg-[#191D25] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Inline Tasting Selection Summary Bar */}
      <AnimatePresence>
        {totalCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#E89D2C]/40 bg-[#161A22] p-5 sm:flex-row sm:items-center sm:px-7"
          >
            <div>
              <p className="text-xs font-medium text-[#E89D2C]">Seleção para Pedido / Mesa</p>
              <p className="mt-1 text-base font-medium text-[#F5F2EB] tabular-nums">
                {totalCount} {totalCount === 1 ? 'item selecionado' : 'itens selecionados'}
                {totalAmount > 0 && (
                  <>
                    <span aria-hidden="true" className="mx-2 text-[#F5F2EB]/30">·</span>
                    <span>
                      Subtotal fixo: {formatAoa(totalAmount)}
                      {hasConsultationItems ? ' + pratos do dia' : ''}
                    </span>
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={onAttachToReservation}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E89D2C] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F2AE44] cursor-pointer"
            >
              <span>Anexar à Reserva ou Pedido</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
