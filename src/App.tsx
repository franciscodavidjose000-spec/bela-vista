import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { MenuItem } from './data/belaVistaData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperiencesBento } from './components/ExperiencesBento';
import { AtmosphereSection } from './components/AtmosphereSection';
import { MenuSection } from './components/MenuSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [menuCategory, setMenuCategory] = useState<MenuItem['category'] | 'todos'>('todos');
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [selectedZoneId, setSelectedZoneId] = useState<string>('terraco');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('19:30');
  const [reservationNotes, setReservationNotes] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setSelections((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleClearSelectionItem = (itemId: string) => {
    setSelections((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  const handleClearAllSelections = () => {
    setSelections({});
  };

  const handleNavigateToMenu = (category: MenuItem['category']) => {
    setMenuCategory(category);
    scrollToSection('carta');
  };

  const handleSelectZoneForReservation = (zoneId: string) => {
    setSelectedZoneId(zoneId);
    scrollToSection('reservas');
  };

  const handleBookTimeSlot = (timeSlot: string) => {
    setSelectedTimeSlot(timeSlot);
    scrollToSection('reservas');
  };

  const handleRequestPrivateEvent = (note: string, zoneId: string) => {
    setSelectedZoneId(zoneId);
    setReservationNotes(note);
    scrollToSection('reservas');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0D10] text-[#F5F2EB]">
        <Navbar onReserveClick={() => scrollToSection('reservas')} />

        <main>
          <HeroSection
            onReserveClick={() => scrollToSection('reservas')}
            onExploreMenuClick={() => scrollToSection('carta')}
          />

          <ExperiencesBento
            onNavigateToMenu={handleNavigateToMenu}
            onSelectZoneForReservation={handleSelectZoneForReservation}
          />

          <AtmosphereSection onBookTimeSlot={handleBookTimeSlot} />

          <MenuSection
            activeCategory={menuCategory}
            onCategoryChange={setMenuCategory}
            selections={selections}
            onUpdateQuantity={handleUpdateQuantity}
            onAttachToReservation={() => scrollToSection('reservas')}
          />

          <EventsSection onRequestPrivateEvent={handleRequestPrivateEvent} />

          <GallerySection />

          <ReservationSection
            selectedZoneId={selectedZoneId}
            onZoneChange={setSelectedZoneId}
            selectedTimeSlot={selectedTimeSlot}
            onTimeSlotChange={setSelectedTimeSlot}
            prefilledNotes={reservationNotes}
            onNotesChange={setReservationNotes}
            selections={selections}
            onClearSelectionItem={handleClearSelectionItem}
            onClearAllSelections={handleClearAllSelections}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
