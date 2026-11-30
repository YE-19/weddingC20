import React from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { GoldDivider, GoldFiligreeCorner } from './FloralElements';

export default function Announcement({ couple, eventDate, venue }) {
  return (
    <section className="relative px-4 pt-8 pb-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto flex min-h-[610px] w-full max-w-[390px] flex-col items-center overflow-hidden rounded-t-[48%] rounded-b-[24px] border border-[#C2A374] bg-[#EDE3D8]/80 px-5 pb-8 pt-16 shadow-[0_12px_35px_rgba(74,66,56,0.08)] sm:min-h-[650px] sm:px-8 sm:pt-[4.5rem]"
      >
        <div className="pointer-events-none absolute inset-2 rounded-t-[48%] rounded-b-[18px] border border-[#C2A374]/50" />
        <GoldFiligreeCorner position="top-left" className="absolute left-4 top-12 h-9 w-9 sm:left-6 sm:top-14 sm:h-11 sm:w-11" />
        <GoldFiligreeCorner position="top-right" className="absolute right-4 top-12 h-9 w-9 sm:right-6 sm:top-14 sm:h-11 sm:w-11" />

        <div className="relative z-10 flex w-full flex-col items-center">
          <div className="relative mb-5 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-[#C2A374] bg-[#F7F1EB] text-[#4A4238]">
            {couple.monogramImage ? (
              <img
                src={couple.monogramImage}
                alt={`${couple.initials || couple.monogram} monogram`}
                className="h-full w-full object-contain p-1"
              />
            ) : (
              <span className="font-cormorant text-[22px] leading-none tracking-[-0.1em]">
                {couple.monogram || 'AD'}
              </span>
            )}
          </div>
          <div className="-mt-3 mb-4 flex items-center gap-2 text-[#8D9B7E]" aria-hidden="true">
            <Leaf className="h-3.5 w-3.5 -rotate-45" />
            <span className="h-px w-8 bg-[#C2A374]/70" />
            <Leaf className="h-3.5 w-3.5 rotate-45" />
          </div>

          <p className="font-serif text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7C7062] sm:text-xs">
            {couple.headerLine || 'TOGETHER WITH THEIR FAMILIES'}
          </p>
          <p className="mt-2 font-serif text-[10px] font-medium uppercase tracking-[0.12em] text-[#4A4238] sm:text-xs sm:tracking-[0.16em]">
            {couple.familyLine1} <span className="px-1 text-[#C2A374]">|</span> {couple.familyLine2}
          </p>

          <div className="my-5 flex w-full items-center gap-3">
            <span className="h-px flex-1 bg-[#C2A374]/70" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C2A374]" />
            <span className="h-px flex-1 bg-[#C2A374]/70" />
          </div>

          <p className="font-serif text-[10px] uppercase tracking-[0.3em] text-[#7C7062]">
            {couple.inviteLead || 'INVITE YOU TO'}
          </p>
          <h1 className="mt-4 font-cormorant text-3xl font-medium uppercase leading-tight tracking-[0.12em] text-[#4A4238] sm:text-4xl">
            {couple.groom} <span className="text-[#C2A374]">&amp;</span> {couple.bride}
          </h1>

          <p className="mt-3 font-script text-5xl leading-tight text-[#4A4238] sm:text-6xl">
            {couple.occasionTitle || 'Engagement Party'}
          </p>

          <GoldDivider className="my-5 w-40" />

          <p className="font-serif text-xs font-medium uppercase tracking-[0.18em] text-[#4A4238]">
            {eventDate.dateDisplay || 'ON DECEMBER 11TH'}
          </p>
          <p className="mt-2 max-w-[270px] font-serif text-[10px] uppercase leading-relaxed tracking-[0.13em] text-[#7C7062] sm:text-xs">
            {eventDate.timeDisplay || 'WE WILL BE WAITING FOR YOU AT 6:00 PM'}
          </p>
          <p className="mt-4 font-serif text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A4238] sm:text-xs">
            {venue.subtitle || "AT THE BRIDE'S HOUSE"}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
