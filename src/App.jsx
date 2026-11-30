import React, { useState, useRef } from 'react';
import { Mail } from 'lucide-react';
import { invitationConfig } from './data/invitationData';

import EnvelopeCover from './components/EnvelopeCover';
import Announcement from './components/Announcement';
import CountdownCalendar from './components/CountdownCalendar';
import VenueLocation from './components/VenueLocation';
import Guestbook from './components/Guestbook';
import AudioPlayer from './components/AudioPlayer';
import Footer from './components/Footer';

export default function App() {
  // Envelope open state
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const currentCouple = invitationConfig.couple;
  const currentDate = invitationConfig.eventDate;
  const currentVenue = invitationConfig.venue;

  const handleStartAudio = () => {
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.warn('Playback error:', err);
      });
    }
  };

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    handleStartAudio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleReopenEnvelope = () => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F1EB] text-[#4A4238] relative selection:bg-[#4A4238] selection:text-white font-serif antialiased overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-[#C2A374]/[0.04] via-transparent to-[#8D9B7E]/[0.05] z-0" />

      {/* Floating Audio Player (Bottom-right matching reference) */}
      <AudioPlayer
        audioRef={audioRef}
        isPlaying={isPlaying}
        onTogglePlay={handleToggleMusic}
      />

      {/* Floating Top Control Toolbar */}
      <div className="fixed top-3.5 left-0 right-0 z-40 px-3.5 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto">
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/50 bg-[#4A4238] text-xs font-bold text-white shadow-md">
            {currentCouple.monogramImage ? (
              <img
                src={currentCouple.monogramImage}
                alt={`${currentCouple.initials || currentCouple.monogram} monogram`}
                className="h-full w-full object-contain"
              />
            ) : (
              currentCouple.monogram || 'LS'
            )}
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Reopen Cover button */}
          <button
            onClick={handleReopenEnvelope}
            title="View Cover Screen"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#4A4238]/25 text-[11px] text-[#4A4238] font-serif shadow-xs hover:bg-[#4A4238] hover:text-white transition-all cursor-pointer"
          >
            <Mail className="w-3 h-3 text-[#4A4238]" />
            <span>Cover</span>
          </button>
        </div>
      </div>

      {/* Section 1: Cover Screen with Romantic Blush Envelope Reveal */}
      <EnvelopeCover
        couple={currentCouple}
        eventDate={currentDate}
        isOpened={isOpened}
        onOpen={handleOpenEnvelope}
        onStartAudio={handleStartAudio}
      />

      <div className="w-full max-w-md mx-auto shadow-sm min-h-screen bg-[#F7F1EB]/95 relative overflow-hidden">
        <Announcement couple={currentCouple} eventDate={currentDate} venue={currentVenue} />

        {/* Section 3: Reception Info, Countdown & Vintage Arched Calendar */}
        <CountdownCalendar
          eventDate={currentDate}
          venue={currentVenue}
          couple={currentCouple}
        />

        {/* Section 4: Venue Location Map with Open in Maps button */}
        <VenueLocation venue={currentVenue} />

        {/* Section 5: Guestbook & Blessings */}
        <Guestbook couple={currentCouple} />

        {/* Footer */}
        <Footer couple={currentCouple} eventDate={currentDate} />
      </div>
    </div>
  );
}
