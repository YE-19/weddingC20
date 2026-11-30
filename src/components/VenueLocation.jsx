import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GoldDivider } from './FloralElements';

export default function VenueLocation({ venue }) {
  return (
    <section id="venue" className="py-8 sm:py-10 px-4 max-w-md mx-auto text-center">
      <div className="mb-6">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-[0.2em] text-[#4A4238] uppercase">
          LOCATION
        </h2>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#4A4238] font-normal tracking-wide mt-2">
          {venue.name}
        </h3>
        {venue.subtitle && (
          <p className="font-serif text-xs sm:text-sm text-[#4A4238]/80 tracking-wider mt-1">
            {venue.subtitle}
          </p>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#C2A374]/50 bg-[#EDE3D8] shadow-md"
      >
        <a
          href={venue.googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-3 top-3 z-20 flex items-center gap-1 rounded-md border border-[#C2A374]/50 bg-white/95 px-2.5 py-1 text-[10px] font-medium text-[#4A4238] shadow-md transition-colors hover:bg-white sm:text-[11px]"
        >
          <span>Maps</span>
          <ExternalLink className="h-3 w-3" />
        </a>
        <iframe
          title="Engagement party location map"
          src={venue.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full grayscale-[5%] contrast-[1.02]"
        />
      </motion.div>

      <div className="w-full flex justify-center mt-7">
        <GoldDivider className="w-40" />
      </div>
    </section>
  );
}
