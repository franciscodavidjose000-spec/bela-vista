import { CONTACT_INFO } from '../data/belaVistaData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F5F2EB]/10 bg-[#08090C]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#inicio"
              className="font-display text-2xl font-semibold text-[#F5F2EB]"
            >
              Bela Vista
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A9A49A]">
              Restaurante continental e River Club na Baixa do Soyo. Pequeno-almoço, almoço, jantar, petiscos, opções vegetarianas e cozinha Halal.
            </p>
            <p className="mt-3 text-xs text-[#E89D2C]">
              {CONTACT_INFO.modalities.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="text-xs font-semibold text-[#F5F2EB]">Navegação</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A9A49A]">
                <li>
                  <a href="#experiencia" className="transition-colors hover:text-[#E89D2C]">
                    Experiência
                  </a>
                </li>
                <li>
                  <a href="#ritmo" className="transition-colors hover:text-[#E89D2C]">
                    Ritmo do Rio
                  </a>
                </li>
                <li>
                  <a href="#carta" className="transition-colors hover:text-[#E89D2C]">
                    Carta
                  </a>
                </li>
                <li>
                  <a href="#agenda" className="transition-colors hover:text-[#E89D2C]">
                    Agenda
                  </a>
                </li>
                <li>
                  <a href="#reservas" className="transition-colors hover:text-[#E89D2C]">
                    Reservas
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5F2EB]">Horário</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#A9A49A] tabular-nums">
                {CONTACT_INFO.hours.map((entry) => (
                  <li key={entry.days}>
                    <span className="text-[#F5F2EB]/85">{entry.days}:</span> {entry.time}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#F5F2EB]">Localização & Contactos</h3>
              <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A9A49A]">
                <p>
                  {CONTACT_INFO.address}
                  <br />
                  <span className="tabular-nums">{CONTACT_INFO.locationCode}</span>
                </p>
                <p className="tabular-nums">
                  {CONTACT_INFO.phones.map((phone, i) => (
                    <span key={phone}>
                      <a
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="text-[#F5F2EB]/90 transition-colors hover:text-[#E89D2C]"
                      >
                        {phone}
                      </a>
                      {i === 0 && <br />}
                    </span>
                  ))}
                </p>
                <p className="text-xs">
                  Instagram:{' '}
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#E89D2C] hover:underline"
                  >
                    {CONTACT_INFO.instagramHandle}
                  </a>
                  <br />
                  Facebook: <span className="text-[#F5F2EB]/85">{CONTACT_INFO.facebookName}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5F2EB]/8 pt-8 text-xs text-[#A9A49A] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} Bela Vista River Club · Soyo, Angola. Todos os direitos reservados.
          </p>
          <p>Baixa do Soyo · Rua da Escola, n.º 17 · V9F7+GPM</p>
        </div>
      </div>
    </footer>
  );
}
