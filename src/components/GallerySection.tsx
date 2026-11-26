import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/belaVistaData';
import { ResilientImage } from './ResilientImage';

type GalleryCategory = 'todos' | GalleryPhoto['category'];

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todas (25)' },
  { id: 'espaco', label: 'O Espaço & Rio' },
  { id: 'pratos', label: 'Pratos do Dia' },
  { id: 'noites', label: 'Noites & Eventos' },
  { id: 'bar', label: 'Bar & Shisha' },
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'todos') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleCategorySwitch = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="galeria" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-5 border-b border-[#F5F2EB]/10 pb-8 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#E89D2C]">Galeria Real · Baixa do Soyo</p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#F5F2EB]">
            O espaço, a esplanada sobre o rio e os nossos pratos reais
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar galeria de fotografias"
          className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[#F5F2EB]/10 bg-[#13161C] p-1.5"
        >
          {GALLERY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategorySwitch(tab.id)}
                className={`relative min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer sm:text-sm ${
                  isActive ? 'text-[#0B0D10]' : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="galleryTabHighlight"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#E89D2C]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Responsive Masonry-feel Photo Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visiblePhotos.map((photo, index) => (
            <motion.button
              layout
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#F5F2EB]/10 bg-[#13161C] text-left transition-colors duration-200 hover:border-[#E89D2C]/50 focus-visible:outline-2 focus-visible:outline-[#E89D2C] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0D10]">
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-85"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EB]/20 bg-[#0B0D10]/75 text-[#F5F2EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#E89D2C]">{photo.categoryLabel}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F2EB]">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A9A49A]">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#F5F2EB]/15 bg-[#13161C]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#F5F2EB]/10 px-5 py-4">
                <div>
                  <p className="text-xs font-medium text-[#E89D2C]">
                    <span>{activePhoto.categoryLabel}</span>
                    <span aria-hidden="true" className="mx-2 text-[#F5F2EB]/30">·</span>
                    <span className="tabular-nums text-[#A9A49A]">
                      {lightboxIndex + 1} / {visiblePhotos.length}
                    </span>
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-[#F5F2EB]">
                    {activePhoto.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Fechar fotografia"
                  onClick={() => setLightboxIndex(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#0B0D10] text-[#F5F2EB] transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex max-h-[70vh] items-center justify-center bg-[#0B0D10]">
                <ResilientImage
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fallbackTitle={activePhoto.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Fotografia anterior"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F2EB]/20 bg-[#0B0D10]/80 text-[#F5F2EB] transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      aria-label="Próxima fotografia"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                      }
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F2EB]/20 bg-[#0B0D10]/80 text-[#F5F2EB] transition-colors hover:border-[#E89D2C] hover:text-[#E89D2C] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-[#F5F2EB]/10 px-5 py-3.5 text-sm text-[#A9A49A]">
                {activePhoto.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
