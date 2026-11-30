export interface WeddingEvent {
  id: string;
  dayTitle: string; // e.g. "Day 1", "Day 2", "The Wedding Day"
  title: string; // e.g. "Sangeet Sandhya"
  gujaratiTitle?: string;
  date: string; // "Wednesday, 9th December 2026"
  shortDate: string; // "09 Dec 2026"
  time: string; // "6:30 PM onwards"
  isoStart: string; // "2026-12-09T18:30:00+05:30"
  isoEnd: string;
  venueName: string; // "Sarkhej Party Plot"
  venueDetail: string; // full address
  venueCategory: "pre-wedding" | "wedding";
  mapLink: string;
  specialNote?: string;
  subEvents?: {
    name: string;
    gujaratiName?: string;
    time: string;
    icon?: string;
    note?: string;
  }[];
  shlokaOrPoetry?: {
    sanskritOrGujarati: string;
    translation: string;
  };
  dressCode?: string;
}

export interface VenueInfo {
  id: "sarkhej" | "saptapadi";
  title: string;
  subtitle: string;
  prominence: "subtle" | "featured";
  venueNameDisplay: string;
  addressLines: string[];
  googleMapUrl: string;
  mapEmbedQuery: string;
  eventsHeld: string[];
  features: string[];
}

export const WEDDING_DATA = {
  couple: {
    groom: {
      name: "Kishan",
      nickname: "Krish",
      title: "Groom",
    },
    bride: {
      name: "Nidhi",
      nickname: "Shona",
      title: "Bride",
    },
    hashtag: "#KishanWedsNidhi",
    tagline: "Two souls, two families, one eternal journey of love and togetherness.",
  },
  dates: {
    weddingDayISO: "2026-12-11T17:00:00+05:30",
    sangeetISO: "2026-12-09T18:30:00+05:30",
    ritualsISO: "2026-12-10T07:30:00+05:30",
    dateRangeDisplay: "9 · 10 · 11 December 2026",
    city: "Ahmedabad, Gujarat",
  },
  spiritualShlokas: [
    {
      title: "Ganesh Vandana",
      sanskrit: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
      meaning: "O Lord Ganesha of the magnificent curved trunk and immense radiance, brilliant like ten million suns, please bless all our auspicious ceremonies to be obstacle-free forever.",
    },
    {
      title: "Mangalashtakam",
      sanskrit: "मंगलम् भगवान् विष्णुः मंगलम् गरुડध्वजः।\nमंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः॥",
      meaning: "Auspicious is Lord Vishnu, auspicious is the Garuda-bannered Lord, auspicious is the lotus-eyed One; may the Almighty bestow supreme blessings upon this sacred union.",
    },
    {
      title: "Vivaha Sankalpa",
      sanskrit: "धर्मे च अर्थे च कामे च नातिचरामि।\nसमञ्जन्तु विश्वेदेवाः समापो हृदयानि नौ॥",
      meaning: "In righteousness, prosperity, and joy, we shall forever walk hand in hand. May all the divine forces unite our hearts as one eternal bond.",
    },
  ],
  events: [
    {
      id: "sangeet",
      dayTitle: "Day 1 · Celebration of Melody & Music",
      title: "Sangeet Sandhya",
      date: "Wednesday, 9th December 2026",
      shortDate: "Wed, 9 Dec 2026",
      time: "6:30 PM onwards",
      isoStart: "2026-12-09T18:30:00+05:30",
      isoEnd: "2026-12-09T23:30:00+05:30",
      venueName: "Sarkhej Party Plot",
      venueDetail: "Sarkhej Party Plot, Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
      venueCategory: "pre-wedding" as const,
      mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      dressCode: "Festive Indian Glamour / Indo-Western & Kurta",
      shlokaOrPoetry: {
        sanskritOrGujarati: "Music • Dance • Togetherness",
        translation: "An enchanting evening of musical performances, rhythm, and joyous celebration under the shimmering lights.",
      },
      specialNote: "To let everyone enjoy the music, performances and celebrations, dinner service will take a graceful pause from 9:00 PM until midnight.\n\nWe kindly request you to arrive early so you don’t miss a moment of the joy, entertainment and celebration 🥳\n\nCome early, celebrate with us, and make memories that last forever! ❤️",
    },
    {
      id: "rituals",
      dayTitle: "Day 2 · Auspicious Vedic Ceremonies & Haldi",
      title: "Sacred Wedding Rituals",
      date: "Thursday, 10th December 2026",
      shortDate: "Thu, 10 Dec 2026",
      time: "7:30 AM – 3:30 PM",
      isoStart: "2026-12-10T07:30:00+05:30",
      isoEnd: "2026-12-10T15:30:00+05:30",
      venueName: "Sarkhej Party Plot",
      venueDetail: "Sarkhej Party Plot, Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
      venueCategory: "pre-wedding" as const,
      mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      dressCode: "Festive Indian Ethnic / Pastels, Yellows & Traditional",
      subEvents: [
        {
          name: "Ganesh Sthapana",
          time: "7:30 AM",
          note: "Invoking Lord Ganesha for auspicious beginnings and obstacle-free festivities.",
        },
        {
          name: "Mandap Muhurat",
          time: "8:15 AM",
          note: "Erection of the holy wedding pillar & sanctifying the wedding mandap.",
        },
        {
          name: "Grah Shanti",
          time: "11:00 AM",
          note: "Prayers to the celestial planets for universal harmony, health, and prosperity.",
        },
        {
          name: "Lunch",
          time: "12:30 PM",
          note: "Traditional festive feast served with love and warmth.",
        },
        {
          name: "Haldi Ceremony",
          time: "2:00 PM",
          note: "A vibrant ceremony of auspicious turmeric, floral petals, songs, and golden blessings.",
        },
      ],
      shlokaOrPoetry: {
        sanskritOrGujarati: "Purity • Blessings • Sacred Beginnings",
        translation: "Ancient Vedic chants, family blessings, and fragrant turmeric sanctifying the sacred threshold of married life.",
      },
    },
    {
      id: "wedding",
      dayTitle: "Day 3 · The Auspicious Wedding Day",
      title: "The Wedding Day – Hast Melap",
      date: "Friday, 11th December 2026",
      shortDate: "Fri, 11 Dec 2026",
      time: "1:00 PM onwards",
      isoStart: "2026-12-11T13:00:00+05:30",
      isoEnd: "2026-12-11T23:00:00+05:30",
      venueName: "Saptapadi Party Plot",
      venueDetail: "Saptapadi Party Plot, Opposite Sudarshan Homes, Behind Shri Bhagwat Vidyapith, Sola, Ahmedabad – 380060",
      venueCategory: "wedding" as const,
      mapLink: "https://maps.app.goo.gl/mDkeifmT9MkqJYKe6?g_st=iw",
      dressCode: "Royal Traditional / Grand Wedding Attire",
      subEvents: [
        {
          name: "Var Prasthan (Groom's Procession)",
          time: "1:00 PM",
          note: "Celebratory procession of the groom and family arriving at the wedding venue.",
        },
        {
          name: "Hast Melap (Sacred Wedding Ceremony)",
          time: "5:00 PM",
          note: "The sacred union of hands, saat phere around the holy agni, and exchange of wedding garlands.",
        },
        {
          name: "Dinner (Sacred Wedding Feast)",
          time: "7:00 PM",
          note: "Delightful royal culinary spread and reception celebrating the newlyweds.",
        },
      ],
      shlokaOrPoetry: {
        sanskritOrGujarati: "Two Souls • Seven Vows • One Eternal Destiny",
        translation: "Before the sacred Agni and the loving witness of our dear ones, two hearts pledge eternal vows of love and devotion.",
      },
    },
  ],
  venues: [
    {
      id: "sarkhej",
      title: "Sangeet & Sacred Rituals Venue",
      subtitle: "9th & 10th December 2026 (Sangeet Sandhya, Vedic Rituals & Haldi)",
      prominence: "featured",
      venueNameDisplay: "Sarkhej Party Plot",
      addressLines: [
        "Sarkhej Party Plot",
        "Beside SPIPA Training Center",
        "Prahladnagar Corporate Road",
        "Ahmedabad, Gujarat",
      ],
      googleMapUrl: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      mapEmbedQuery: "Sarkhej+Party+Plot+Beside+SPIPA+Training+Center+Prahladnagar+Corporate+Road+Ahmedabad",
      eventsHeld: [
        "Sangeet Sandhya (9 Dec · 6:30 PM onwards)",
        "Ganesh Sthapana & Mandap Muhurat (10 Dec · 7:30 AM)",
        "Grah Shanti & Lunch (10 Dec · 11:00 AM)",
        "Haldi Ceremony (10 Dec · 2:00 PM)",
      ],
      features: [
        "Spacious Musical Lawn & Stage",
        "Dedicated Vedic Ritual Mandap",
        "Convenient Valet & Guest Parking",
        "Instant Google Maps QR Access",
      ],
    },
    {
      id: "saptapadi",
      title: "Grand Wedding Day Venue",
      subtitle: "11th December 2026 (Var Prasthan, Hast Melap & Sacred Feast)",
      prominence: "featured",
      venueNameDisplay: "Saptapadi Party Plot",
      addressLines: [
        "Saptapadi Party Plot",
        "Opposite Sudarshan Homes",
        "Behind Shri Bhagwat Vidyapith, Sola",
        "Ahmedabad – 380060, Gujarat",
      ],
      googleMapUrl: "https://maps.app.goo.gl/mDkeifmT9MkqJYKe6?g_st=iw",
      mapEmbedQuery: "Saptapadi+Party+Plot+Sola+Ahmedabad",
      eventsHeld: [
        "Var Prasthan (11 Dec · 1:00 PM)",
        "Hast Melap (11 Dec · 5:00 PM)",
        "Dinner (11 Dec · 7:00 PM)",
      ],
      features: [
        "Royal Wedding Mandap & Sacred Fire Altar",
        "Sacred Wedding Feast & Dining Pavilion",
        "Ample Guest Parking & Valet",
        "Instant Google Maps QR Access",
      ],
    },
  ] as VenueInfo[],
  saptapadiVows: [
    {
      step: 1,
      sanskrit: "इष एकपदी भव",
      english: "First Vow for Nourishment & Pure Living",
      meaning: "We take the first step together to nourish each other with health, purity, and mindful living.",
    },
    {
      step: 2,
      sanskrit: "ऊर्जे द्विपदी भव",
      english: "Second Vow for Mental & Spiritual Strength",
      meaning: "We take the second step together to strengthen each other in times of joy and challenge.",
    },
    {
      step: 3,
      sanskrit: "रायस्पोषाय त्रिपदी भव",
      english: "Third Vow for Prosperity & Righteous Wealth",
      meaning: "We take the third step together to build honest prosperity and share our wealth with society.",
    },
    {
      step: 4,
      sanskrit: "मायोभव्याय चतुष्पदी भव",
      english: "Fourth Vow for Harmony, Mutual Respect & Joy",
      meaning: "We take the fourth step together to honor our parents and families with deep love and devotion.",
    },
    {
      step: 5,
      sanskrit: "प्रजाभ्यः पञ्चपदी भव",
      english: "Fifth Vow for Noble Family Values & Children",
      meaning: "We take the fifth step together to nurture future generations with virtue, kindness, and wisdom.",
    },
    {
      step: 6,
      sanskrit: "ऋतुभ्यः षट्पदी भव",
      english: "Sixth Vow for Lifelong Companionship in All Seasons",
      meaning: "We take the sixth step together to remain inseparable companions through every changing season of life.",
    },
    {
      step: 7,
      sanskrit: "सखे सप्तपदी भव",
      english: "Seventh Vow for Eternal Friendship & Spiritual Union",
      meaning: "We take the seventh step together as true soulmates and lifelong friends, united forever in love and dharma.",
    },
  ],
};
