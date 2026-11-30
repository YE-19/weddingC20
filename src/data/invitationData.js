import adMonogramImage from "../assets/ad.png";

export const invitationConfig = {
  // Couple details
  couple: {
    groom: "Abdelrahman",
    groomTitle: "GROOM",
    bride: "Dina",
    brideTitle: "BRIDE",
    coverGroom: "Abdelrahman",
    coverBride: "Dina",
    primary: "Abdelrahman & Dina",
    initials: "A & D",
    monogram: "AD",
    monogramImage: adMonogramImage,
    eventTitle: "Engagement Party",
    ceremonyHeader: "ENGAGEMENT CELEBRATION",
    announcementLine1: "TOGETHER WITH THEIR FAMILIES",
    announcementLine2: "EHAB ELSALLAB | HOSAM ZAGHLOUL",
    partyHeader: "ENGAGEMENT CELEBRATION",
    quote: "Together with their families, we joyfully invite you to celebrate this special occasion.",
    familyLine1: "EHAB ELSALLAB",
    familyLine2: "HOSAM ZAGHLOUL",
    headerLine: "TOGETHER WITH THEIR FAMILIES",
    inviteLead: "INVITE YOU TO",
    occasionTitle: "Engagement Party",
  },

  // Date & Time (December 11, 2026 at 6:00 PM)
  eventDate: {
    display: "December 11, 2026",
    dayOfWeek: "FRIDAY",
    dayNumber: "11",
    monthName: "DECEMBER",
    year: "2026",
    time: "6:00 PM",
    welcomeTime: "6:00 PM",
    receptionTime: "6:00 PM",
    targetIso: "2026-12-11T18:00:00",
    monthIndex: 11, // 0-based: December = 11
    highlightDay: 11,
    dateDisplay: "ON DECEMBER 11TH",
    timeDisplay: "WE WILL BE WAITING FOR YOU AT 6:00 PM",
  },

  // Venue details
  venue: {
    name: "The Bride's House",
    subtitle: "AT THE BRIDE'S HOUSE",
    address: "",
    city: "",
    googleMapsLink: "https://www.google.com/maps?q=31.045007705688477,31.349637985229492&z=17&hl=en",
    mapEmbedUrl: "https://maps.google.com/maps?q=31.045007705688477,31.349637985229492&hl=en&z=17&output=embed",
  },

  // Schedule / Timeline
  timeline: [
    { time: "18:00", title: "Guest Welcome & Reception" },
    { time: "18:30", title: "Engagement Ceremony" },
    { time: "19:30", title: "Dinner & Celebration" },
    { time: "21:00", title: "Music & Festivities" },
    { time: "22:30", title: "Dessert & Photos" },
  ],

  // Initial guestbook wishes
  initialWishes: [
    {
      id: "w-1",
      name: "Ahmed & Family",
      wishes: "Wishing Abdelrahman & Dina a lifetime filled with love, laughter, and endless joy! Congratulations!",
      timestamp: "Today",
      likes: 24,
    },
    {
      id: "w-2",
      name: "Sara & Mohamed",
      wishes: "Warmest congratulations to Abdelrahman & Dina on this beautiful occasion! Wishing you both the very best!",
      timestamp: "Today",
      likes: 18,
    },
  ],
};

