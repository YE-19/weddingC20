import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CheckCircle2, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GoldVintageCalendarFrame, GoldDivider } from './FloralElements';

export default function CountdownCalendar({ eventDate, venue, couple }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('1');
  const [status, setStatus] = useState('attending');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(eventDate.targetIso || '2026-12-11T18:00:00').getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [eventDate.targetIso]);

  // Calendar setup (Starting Monday: Mo Tu We Th Fr Sa Su)
  const year = parseInt(eventDate.year, 10) || 2026;
  const monthIndex = eventDate.monthIndex ?? 11; // December = 11
  const highlightDay = eventDate.highlightDay || 11;

  // Day of week for 1st of month: JS Date returns 0 for Sunday.
  // Converting to Monday-based: 0 -> Mo, 1 -> Tu ... 6 -> Su
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const startDay = firstDay === 0 ? 6 : firstDay - 1; // 0 for Monday, 6 for Sunday
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const calendarSlots = [];
  for (let i = 0; i < startDay; i++) {
    calendarSlots.push({ day: null, isCurrent: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarSlots.push({
      day: d,
      isCurrent: true,
      isHighlighted: d === highlightDay,
    });
  }

  // Handle Add to Calendar (.ics download)
  const handleAddToCalendar = (e) => {
    e.preventDefault();
    const eventYear = eventDate.year || '2026';
    const eventMonth = String(eventDate.monthIndex !== undefined ? eventDate.monthIndex + 1 : 11).padStart(2, '0');
    const eventDay = String(eventDate.dayNumber || '11').padStart(2, '0');
    const dtStart = `${eventYear}${eventMonth}${eventDay}T170000Z`;
    const dtEnd = `${eventYear}${eventMonth}${eventDay}T230000Z`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:Engagement Party: ${couple.primary || 'Abdelrahman & Dina'}`,
      `DESCRIPTION:Join us for the engagement party of ${couple.primary || 'Abdelrahman & Dina'}.`,
      `LOCATION:${venue?.name || "The Bride's House"}, ${venue?.address || ''}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${(couple.primary || 'Abdelrahman_Dina').replace(/\s+/g, '_')}_Engagement_Party.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleConfirmAttendance = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setIsSuccess(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#4A4238', '#C2A374', '#EDE3D8', '#4A4238'],
      });
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => {
      setIsAttendanceModalOpen(false);
      setIsSuccess(false);
      setGuestName('');
    }, 1800);
  };

  return (
    <section id="reception" className="relative py-8 sm:py-10 px-4 max-w-md mx-auto text-center overflow-hidden">
      <div className="relative z-10 flex flex-col items-center">
        {/* Celebration details */}
        <p className="font-serif text-xs sm:text-sm font-medium tracking-[0.16em] text-[#4A4238] uppercase mb-2">
          {couple.partyHeader || 'ENGAGEMENT CELEBRATION'}
        </p>

        {/* Main Event Time: 7:00 PM */}
        <div className="font-serif text-2xl sm:text-3xl text-[#4A4238] font-normal tracking-wide mb-3">
          {eventDate.time || '6:00 PM'}
        </div>

        {/* Event date */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 my-1 text-[#4A4238]">
          <span className="font-serif text-xs sm:text-sm tracking-[0.2em] uppercase font-medium">
            {eventDate.dayOfWeek || 'FRIDAY'}
          </span>
          <span className="text-[#C2A374] text-base font-light">|</span>
          <span className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">
            {eventDate.dayNumber || '11'}
          </span>
          <span className="text-[#C2A374] text-base font-light">|</span>
          <span className="font-serif text-xs sm:text-sm tracking-[0.2em] uppercase font-medium">
            {eventDate.monthName || 'DECEMBER'}
          </span>
        </div>

        {/* Year: 2026 */}
        <div className="font-serif text-sm sm:text-base text-[#4A4238] font-normal tracking-wide mt-1 mb-5">
          {eventDate.year || '2026'}
        </div>

        {/* Schedule Highlights: WELCOME & RECEPTION Columns */}
        <div className="grid grid-cols-2 gap-8 sm:gap-12 my-3 text-center">
          <div>
            <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.22em] text-[#4A4238] font-medium mb-1">
              WELCOME
            </p>
            <p className="font-serif text-sm sm:text-base text-[#4A4238] font-normal tracking-wide">
              {eventDate.welcomeTime || '6:00 PM'}
            </p>
          </div>

          <div>
            <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.22em] text-[#4A4238] font-medium mb-1">
              RECEPTION
            </p>
            <p className="font-serif text-sm sm:text-base text-[#4A4238] font-normal tracking-wide">
              {eventDate.receptionTime || '6:00 PM'}
            </p>
          </div>
        </div>

        {/* ENLARGED PROMINENT COUNTDOWN SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[340px] sm:max-w-[360px] my-6 p-4 sm:p-5 rounded-3xl bg-white/80 backdrop-blur-xs border border-[#C2A374]/60 shadow-[0_8px_25px_rgba(74,66,56,0.10)] relative"
        >
          {/* Section Header */}
          <div className="flex items-center justify-center gap-2.5 mb-3.5">
            <span className="h-[0.8px] w-8 bg-[#C2A374]/70" />
            <h3 className="font-serif text-xs sm:text-sm font-bold tracking-[0.28em] text-[#4A4238] uppercase">
              COUNTDOWN
            </h3>
            <span className="h-[0.8px] w-8 bg-[#C2A374]/70" />
          </div>

          {/* 4 Prominent Cards */}
          <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full">
            {[
              { label: 'DAYS', value: timeLeft.days },
              { label: 'HOURS', value: timeLeft.hours },
              { label: 'MINS', value: timeLeft.minutes },
              { label: 'SECS', value: timeLeft.seconds },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center py-3 sm:py-3.5 px-1 rounded-2xl bg-gradient-to-b from-white to-[#EDE3D8] border border-[#C2A374]/40 shadow-xs hover:border-[#4A4238]/60 transition-all duration-300"
              >
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#4A4238] leading-none mb-1 tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[9px] sm:text-[10px] font-serif font-semibold tracking-[0.18em] uppercase text-[#4A4238]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Vintage Arched Gold Calendar Frame (Matching Screenshot 2) */}
        <div className="w-full max-w-[340px] sm:max-w-[360px] my-4">
          <GoldVintageCalendarFrame className="w-full">
            {/* Calendar Month Header */}
            <h4 className="font-serif text-sm sm:text-base font-semibold text-[#4A4238] mb-3 text-center tracking-wide">
              {eventDate.monthName.charAt(0) + eventDate.monthName.slice(1).toLowerCase()} {eventDate.year}
            </h4>

            {/* Weekday Row: Mo Tu We Th Fr Sa Su */}
            <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-[#4A4238]/80 pb-2 border-b border-[#C2A374]/40 mb-2.5">
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
              <span>Su</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-y-1.5 text-center text-xs sm:text-sm">
              {calendarSlots.map((slot, idx) => (
                <div key={idx} className="h-7 sm:h-8 flex items-center justify-center relative">
                  {!slot.day ? (
                    <span className="text-transparent" />
                  ) : slot.isHighlighted ? (
                    // Highlight the event date with a heart and legible white numerals.
                    <div className="relative flex items-center justify-center">
                      <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-[#4A4238] fill-[#4A4238] drop-shadow-xs" />
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] sm:text-xs font-bold text-white font-serif">
                        {slot.day}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[#4A4238]/85 font-normal">
                      {slot.day}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </GoldVintageCalendarFrame>
        </div>

        {/* Add to Calendar Link */}
        <button
          onClick={handleAddToCalendar}
          className="font-serif text-xs sm:text-sm text-[#4A4238] underline underline-offset-4 decoration-[#C2A374] hover:text-[#4A4238] my-5 tracking-wide cursor-pointer transition-colors"
        >
          Add to Calendar
        </button>

        {/* Confirm Attendance Pill Button (Matching Screenshot 2) */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsAttendanceModalOpen(true)}
          className="w-full max-w-[270px] py-3.5 px-6 rounded-full bg-[#4A4238] hover:bg-[#393229] text-white font-serif tracking-[0.16em] font-semibold text-xs sm:text-sm uppercase shadow-[0_6px_20px_rgba(74,66,56,0.22)] transition-all cursor-pointer"
        >
          CONFIRM ATTENDANCE
        </motion.button>
      </div>

      {/* Attendance Modal */}
      <AnimatePresence>
        {isAttendanceModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#4A4238]/70 backdrop-blur-xs flex items-center justify-center p-4 select-none"
            onClick={() => setIsAttendanceModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative max-w-sm w-full bg-[#F7F1EB] rounded-3xl p-6 shadow-2xl border border-[#C2A374] text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsAttendanceModalOpen(false)}
                className="absolute top-4 right-4 text-[#4A4238]/60 hover:text-[#4A4238] p-1.5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-xl font-bold text-[#4A4238] mb-1">
                Confirm Attendance
              </h3>
              <p className="text-xs text-[#4A4238]/70 mb-5">
                We would love to know if you can join us!
              </p>

              {isSuccess ? (
                <div className="py-6 flex flex-col items-center justify-center space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-[#4A4238]" />
                  <p className="font-serif text-base font-bold text-[#4A4238]">
                    Attendance Confirmed!
                  </p>
                  <p className="text-xs text-[#4A4238]/70">
                    Thank you {guestName}! Looking forward to seeing you.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleConfirmAttendance} className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-serif font-bold text-[#4A4238] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Ahmed & Family"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A4238]/20 focus:border-[#4A4238] focus:outline-none text-xs text-[#4A4238]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif font-bold text-[#4A4238] mb-1">
                      Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setStatus('attending')}
                        className={`py-2 px-2 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                          status === 'attending'
                            ? 'bg-[#4A4238] text-white border-[#4A4238]'
                            : 'bg-white text-[#4A4238] border-[#4A4238]/20'
                        }`}
                      >
                        Attending
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus('declined')}
                        className={`py-2 px-2 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                          status === 'declined'
                            ? 'bg-[#4A4238] text-white border-[#4A4238]'
                            : 'bg-white text-[#4A4238] border-[#4A4238]/20'
                        }`}
                      >
                        Cannot Attend
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-full bg-[#4A4238] hover:bg-[#393229] text-white font-serif text-xs uppercase tracking-wider font-semibold shadow-md cursor-pointer transition-colors"
                  >
                    Submit
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
