import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { href: '#experiencia', label: 'Experiência' },
  { href: '#carta', label: 'Carta' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#reservas', label: 'Reservas' },
];

export function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#0B0D10]/92 backdrop-blur-md border-b border-[#F5F2EB]/10'
            : 'bg-gradient-to-b from-[#0B0D10]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#inicio"
            className="font-display text-xl font-semibold tracking-tight text-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E89D2C]"
          >
            Bela Vista
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5F2EB]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F2EB] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#E89D2C] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E89D2C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onReserveClick}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#E89D2C] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#F2AE44] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB] cursor-pointer"
            >
              Reservar Mesa
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F2EB]/15 bg-[#13161C]/80 text-[#F5F2EB] transition-colors hover:border-[#E89D2C]/50 focus-visible:outline-2 focus-visible:outline-[#E89D2C]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-[#E89D2C]/85"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 border-b border-[#F5F2EB]/10 bg-[#0B0D10]/98 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Menu móvel">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNav(item.href);
                  }}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#F5F2EB]/8 py-2 text-base font-medium text-[#F5F2EB] transition-colors hover:text-[#E89D2C]"
                >
                  <span>{item.label}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReserveClick();
                }}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#E89D2C] px-5 py-3 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-[#F2AE44]"
              >
                Reservar Mesa
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
