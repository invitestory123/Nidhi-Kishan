export interface WeddingEvent {
  id: string;
  dayTitle: string; // e.g. "Day 1", "Day 2", "The Wedding Day"
  title: string; // e.g. "Sangeet Sandhya – Musical Night"
  gujaratiTitle: string; // e.g. "સંગીત સંધ્યા"
  date: string; // "Wednesday, 9th December 2026"
  shortDate: string; // "09 Dec 2026"
  time: string; // "6:30 PM onwards"
  isoStart: string; // "2026-12-09T18:30:00+05:30"
  isoEnd: string;
  venueName: string; // "Beside SPIPA Training Center, Prahladnagar"
  venueDetail: string; // full address
  venueCategory: "pre-wedding" | "wedding";
  mapLink: string;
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
  prominence: "subtle" | "featured"; // subtle for sarkhej, featured for saptapadi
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
      gujaratiName: "કિશન",
      title: "Groom",
    },
    bride: {
      name: "Nidhi",
      nickname: "Shona",
      gujaratiName: "નિધિ (શોના)",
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
      title: "Ganesh Vandana (શુભ ગણેશ સ્થાપના)",
      sanskrit: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
      gujarati: "ગણપતિ બાપાના ચરણોમાં વંદન, વિઘ્નો હરનારા દેવ સર્વ શુભ કાર્યો સિદ્ધ કરો.",
      meaning: "O Lord with the curved trunk and immense aura, brilliant like ten million suns, please make all our endeavors obstacle-free forever.",
    },
    {
      title: "Mangalashtakam (મંગલાષ્ટક)",
      sanskrit: "मंगलम् भगवान् विष्णुः मंगलम् गरुडध्वजः।\nमंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः॥",
      gujarati: "ભગવાન વિષ્ણુ મંગલરૂપ છે, ગરુડધ્વજ મંગલરૂપ છે, કમળનયન શ્રી હરિ સદાય મંગલ કરો.",
      meaning: "Auspicious is Lord Vishnu, auspicious is the Garuda-bannered Lord, auspicious is the lotus-eyed One; may Lord Hari bestow supreme blessings.",
    },
    {
      title: "Vivaha Sankalpa (સપ્તપદી સંકલ્પ)",
      sanskrit: "धर्मे च अर्थे च कामे च नातिचरामि।\nसमञ्जन्तु विश्वेदेवाः समापो हृदयानि नौ॥",
      gujarati: "ધર્મ, અર્થ અને કામના પવિત્ર પંથે આપણે સદાય એકબીજાના સથવારે અડગ રહીશું.",
      meaning: "In righteousness, prosperity, and joy, we shall forever walk side-by-side. May all the divine forces unite our hearts as one.",
    },
  ],
  gujaratiPoetry: {
    sangeet: `ઝાંઝરને બાંધવા નીચે તો નમે જ -
ભલે ને ના રમે, પણ ગરબો તો ગમે જ.
સુર, તાલ અને સંગીતના સથવારે આપનું હાર્દિક સ્વાગત છે.`,
    mandap: `ગણપતિ રાજી થાય, ત્યારે આંગણે ચંદરવો બંધાય...
કુળદેવી રાજી થાય, ત્યારે આંગણે માણેકસ્તંભ રોપાય...
રૂડા અવસરે સ્વજન ભેગા થાય, ત્યારે હૈયે ખુશીઓનો સરવાળો થાય.`,
    grahshanti: `આંબા - લીલા માંડવિયા બંધાય, ત્યારે સ્વજન સહુ હરખાય...
આંગણિયા રાજી થાય જ્યારે, ગ્રહશાંતિ પૂજન થાય.
ગૃહસ્થાશ્રમના મંગલ પ્રભાતે આપ સહુના પાવન આશીર્વાદ અપેક્ષિત છે.`,
    lagna: `મારે તોરણ્યે વરરાજા પધારે, હસ્તમેળાપની મંગલ ઘડી આવે...
હવનકુંડમાં સાક્ષી બની અગ્નિદેવ, સપ્તપદીના પવિત્ર સાત વચનો સાથે
જીવનના નવા અધ્યાયનો પ્રારંભ થાય... પધારજો!`,
    aavkaar: `નવયુગલ કિશન અને નિધિ (શોના) ને આવકારવા
અને એમને અખંડ સ્નેહ તથા મંગલ આશીર્વાદ પાઠવવા
આપનું ભાવભર્યું સ્નેહ-આમંત્રણ છે.`,
  },
  events: [
    {
      id: "sangeet",
      dayTitle: "Day 1 · Celebration of Melody & Garba",
      title: "Sangeet Sandhya – Musical Night",
      gujaratiTitle: "સંગીત સંધ્યા – મ્યુઝિકલ નાઇટ",
      date: "Wednesday, 9th December 2026",
      shortDate: "Wed, 9 Dec 2026",
      time: "6:30 PM onwards",
      isoStart: "2026-12-09T18:30:00+05:30",
      isoEnd: "2026-12-09T23:30:00+05:30",
      venueName: "Beside SPIPA Training Center, Prahladnagar",
      venueDetail: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
      venueCategory: "pre-wedding" as const,
      mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      dressCode: "Traditional Glamour / Gujarati Chaniya Choli & Kurta",
      shlokaOrPoetry: {
        sanskritOrGujarati: `“ઝાંઝરને બાંધવા નીચે તો નમે જ - ભલે ને ના રમે, પણ ગરબો તો ગમે જ!”`,
        translation: "An evening of shimmering beats, authentic Garba, music, and joyous celebration under the winter stars.",
      },
    },
    {
      id: "rituals",
      dayTitle: "Day 2 · Auspicious Vedic Ceremonies",
      title: "Sacred Wedding Rituals",
      gujaratiTitle: "મંગલ વિધિ – ગણેશ સ્થાપના, મંડપ મુહૂર્ત & ગ્રહશાંતિ",
      date: "Thursday, 10th December 2026",
      shortDate: "Thu, 10 Dec 2026",
      time: "7:30 AM – 1:30 PM",
      isoStart: "2026-12-10T07:30:00+05:30",
      isoEnd: "2026-12-10T14:00:00+05:30",
      venueName: "Beside SPIPA Training Center, Prahladnagar",
      venueDetail: "Beside SPIPA Training Center, Prahladnagar Corporate Road, Ahmedabad",
      venueCategory: "pre-wedding" as const,
      mapLink: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      dressCode: "Festive Indian Ethnic / Pastels & Yellows",
      subEvents: [
        {
          name: "Ganesh Sthapana",
          gujaratiName: "ગણેશ સ્થાપના",
          time: "7:30 AM",
          note: "Invoking Lord Ganesha for auspicious beginnings and obstacle-free festivities.",
        },
        {
          name: "Mandap Muhurat",
          gujaratiName: "મંડપ મુહૂર્ત",
          time: "8:15 AM",
          note: "Erection of the holy wedding pillar (Manek Stambh) & sanctifying the mandap.",
        },
        {
          name: "Grah Shanti",
          gujaratiName: "ગ્રહ શાંતિ",
          time: "11:00 AM",
          note: "Prayers to celestial planets (Navagraha) for universal harmony, health, and prosperity.",
        },
        {
          name: "Lunch",
          gujaratiName: "મંગલ ભોજન",
          time: "12:30 PM",
          note: "Traditional Gujarati festive feast served with love and warmth.",
        },
      ],
      shlokaOrPoetry: {
        sanskritOrGujarati: `“ગણપતિ રાજી થાય ત્યારે આંગણે ચંદરવો બંધાય, કુળદેવી રાજી થાય ત્યારે માણેકસ્તંભ રોપાય...”`,
        translation: "Sacred Vedic rituals sanctifying the union with family blessings and ancient divine chants.",
      },
    },
    {
      id: "wedding",
      dayTitle: "Day 3 · The Grand Wedding Day",
      title: "The Wedding Day – Hasta Melap & Saptapadi",
      gujaratiTitle: "શુભ લગ્ન ઉત્સવ – હસ્તમેળાપ & સપ્તપદી",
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
          gujaratiName: "જાન પ્રસ્થાન / વરઘોડો",
          time: "1:00 PM",
          note: "Celebratory procession of the groom and family arriving at the wedding venue.",
        },
        {
          name: "Hasta Melap (Sacred Wedding Ceremony)",
          gujaratiName: "હસ્ત મેળાપ & સપ્તપદી",
          time: "5:00 PM",
          note: "The sacred union of hands, saat phere around the holy agni, and exchange of garlands.",
        },
        {
          name: "Dinner (Grand Wedding Feast)",
          gujaratiName: "મંગલ પ્રીતિભોજન",
          time: "7:00 PM",
          note: "Delightful royal culinary spread and reception celebrating the newlyweds.",
        },
      ],
      shlokaOrPoetry: {
        sanskritOrGujarati: `“હવનકુંડમાં સાક્ષી બની અગ્નિદેવ, અમર બનતા સંબંધ જોવા તમે પધારજો...”`,
        translation: "Two hearts pledging seven eternal vows before the sacred fire, embarking on a lifetime of unity.",
      },
    },
  ],
  venues: [
    {
      id: "saptapadi",
      title: "Crown Wedding Venue",
      subtitle: "The Sacred Vows & Grand Wedding Celebration",
      prominence: "featured",
      venueNameDisplay: "Saptapadi Party Plot",
      addressLines: [
        "Opposite Sudarshan Homes",
        "Behind Shri Bhagwat Vidyapith, Sola",
        "Ahmedabad – 380060, Gujarat",
      ],
      googleMapUrl: "https://maps.app.goo.gl/mDkeifmT9MkqJYKe6?g_st=iw",
      mapEmbedQuery: "Saptapadi+Party+Plot+Sola+Ahmedabad",
      eventsHeld: ["Var Prasthan (1:00 PM)", "Hasta Melap (5:00 PM)", "Dinner (7:00 PM)"],
      features: [
        "Grand Wedding Mandap & Saat Phere Altar",
        "Royal Wedding Feast & Dining Pavilion",
        "Ample Guest Parking & Valet",
        "Downloadable Directional QR Code",
      ],
    },
    {
      id: "sarkhej",
      title: "Pre-Wedding Ceremonies Venue",
      subtitle: "Sangeet Sandhya & Sacred Morning Rituals",
      prominence: "subtle",
      venueNameDisplay: "Prahladnagar Corporate Road Venue",
      addressLines: [
        "Beside SPIPA Training Center",
        "Prahladnagar Corporate Road",
        "Ahmedabad, Gujarat",
        "(Sarkhej Party Plot location)",
      ],
      googleMapUrl: "https://maps.app.goo.gl/ZDTHHqMg21Pw7FZE6?g_st=iw",
      mapEmbedQuery: "Beside+SPIPA+Training+Center+Prahladnagar+Corporate+Road+Ahmedabad",
      eventsHeld: [
        "Sangeet Sandhya – Musical Night (Dec 9, 6:30 PM)",
        "Ganesh Sthapana & Mandap Muhurat (Dec 10, 7:30 AM)",
        "Grah Shanti & Festive Lunch (Dec 10, 11:00 AM)",
      ],
      features: [
        "Spacious Lawn for Garba & Raas",
        "Vedic Ritual Mandap Area",
        "Easy Access via Prahladnagar Corporate Road",
        "Downloadable Directional QR Code",
      ],
    },
  ] as VenueInfo[],
  saptapadiVows: [
    {
      step: 1,
      sanskrit: "इष एकपदी भव",
      english: "First Vow for Nourishment & Pure Living",
      gujarati: "પ્રથમ ફેરો: સુખ, શાંતિ, આરોગ્ય અને પોષણ માટે",
      meaning: "We take the first step together to nourish each other with health, purity, and mindful living.",
    },
    {
      step: 2,
      sanskrit: "ऊर्जे द्विपदी भव",
      english: "Second Vow for Mental & Spiritual Strength",
      gujarati: "દ્વિતીય ફેરો: શારીરિક, માનસિક અને આધ્યાત્મિક શક્તિ માટે",
      meaning: "We take the second step together to strengthen each other in times of joy and challenge.",
    },
    {
      step: 3,
      sanskrit: "रायस्पोषाय त्रिपदी भव",
      english: "Third Vow for Prosperity & Righteous Wealth",
      gujarati: "તૃતીય ફેરો: ધર્મયુક્ત સમૃદ્ધિ અને સદ્કાર્યો માટે",
      meaning: "We take the third step together to build honest prosperity and share our wealth with society.",
    },
    {
      step: 4,
      sanskrit: "मायोभव्याय चतुष्पदी भव",
      english: "Fourth Vow for Harmony, Mutual Respect & Joy",
      gujarati: "ચતુર્થ ફેરો: પારિવારિક સ્નેહ, સન્માન અને આનંદ માટે",
      meaning: "We take the fourth step together to honor our parents and families with deep love and devotion.",
    },
    {
      step: 5,
      sanskrit: "प्रजाभ्यः पञ्चपदी भव",
      english: "Fifth Vow for Noble Family Values & Children",
      gujarati: "પંચમ ફેરો: સદ્ગુણી સંતતિ અને ઉત્તમ સંસ્કારો માટે",
      meaning: "We take the fifth step together to nurture future generations with virtue, kindness, and wisdom.",
    },
    {
      step: 6,
      sanskrit: "ऋतुभ्यः षट्पदी भव",
      english: "Sixth Vow for Lifelong Companionship in All Seasons",
      gujarati: "ષષ્ઠ ફેરો: જીવનની તમામ ઋતુઓમાં સદાય સાથે રહેવા માટે",
      meaning: "We take the sixth step together to remain inseparable companions through every changing season of life.",
    },
    {
      step: 7,
      sanskrit: "सखे सप्तपदी भव",
      english: "Seventh Vow for Eternal Friendship & Spiritual Union",
      gujarati: "સપ્તમ ફેરો: શાશ્વત મૈત્રી, સમર્પણ અને આધ્યાત્મિક એકતા માટે",
      meaning: "We take the seventh step together as true soulmates and lifelong friends, united forever in love and dharma.",
    },
  ],
};
