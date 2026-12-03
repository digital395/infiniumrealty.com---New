export type ProjectHome = {
  type: string;
  area: string;
};

export type Project = {
  slug: string;

  hero?: {
    bannerImage: string;
    eyebrow?: string;
    title?: string;
    location?: string;
    visualLabel?: string;
    bhkText?: string;
  };

  overview?: {
    eyebrow?: string;
    title?: string;
    description?: string;

    stats?: {
      value: string;
      label: string;
    }[];

    reraNumber?: string;
  };

  homes?: {
    eyebrow?: string;
    title?: string;
    image: string;
    imageAlt?: string;

    homes: ProjectHome[];

    brochureLabel?: string;
    brochureHref?: string;
  };

  amenities?: {
    eyebrow?: string;
    title?: string;
    image: string;
    imageAlt?: string;
    visualLabel?: string;

    amenities: {
      title: string;
    }[];
  };

  neighbourhood?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    locationLabel?: string;
    locationHref?: string;
  };
};

export type ContactData = {
  eyebrow: string;

  heading: {
    lineOne: string;
  };

  description: string;

  details: {
    id: number;
    icon: 'location' | 'email';
    title: string;
    subtitle?: string;
    value?: string;
    href?: string;
    lines?: string[];
  }[];

  form: {
    eyebrow: string;

    fields: {
      id: string;
      label: string;
      placeholder: string;
      type: string;
      required: boolean;
    }[];

    button: string;
  };
};

export const projects: Project[] = [
  /* ------------------------------ UPCOMING ------------------------------ */
  {
    slug: 'infinium-harmony',

    hero: {
      bannerImage: '/images/projects/infinium-harmony.webp',
      eyebrow: 'INFINIUM HARMONY / UPCOMING',
      title: 'Where life finds\nits own rhythm.',
      location: 'OFF AVINASHI ROAD · COIMBATORE',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '3 BHK apartments & 3, 4 BHK villas',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / HARMONY',
      title: 'A symphony of space,\ncomfort & community.',
      description:
        'Apartments and villas in one thoughtfully planned community, opposite Reeds World School off Avinashi Road. A choice of homes, close to the airport and the Kalapatti IT corridor, within a secured gated community.',
      stats: [
        { value: '3.22', label: 'ACRES' },
        { value: '90', label: 'RESIDENCES' },
        { value: '50', label: 'AMENITIES' },
        { value: '55 + 35', label: 'APARTMENTS + VILLAS' },
      ],
      reraNumber: 'RERA: TNRERA/11/BLG/0373/2026',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'Villas and apartments,\nside by side.',
      image: '/images/projects/infinium-harmony-homes.webp',
      imageAlt: 'Infinium Harmony villas and apartments',
      homes: [
        { type: '3 BHK · Executive Villa', area: '2,316 sq.ft.' },
        { type: '3 BHK · Signature Villa', area: '2,681 sq.ft.' },
        { type: '4 BHK · Signature Villa', area: '3,716 sq.ft.' },
        { type: '3 BHK · Apartment', area: '1,481 sq.ft.' },
        { type: '3 BHK · Apartment Grande', area: '1,764 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Room to breathe.',
      image: '/images/projects/infinium-harmony-amenities.webp',
      imageAlt: 'Infinium Harmony lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: 'Clubhouse with double-height lobby' },
        { title: 'Gym, sauna & steam room' },
        { title: 'Pickleball court & multipurpose turf' },
        { title: 'Party hall & meeting room' },
        { title: 'Adventure park & kids play area' },
        { title: 'Yoga deck & meditation garden' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Off Avinashi Road,\nopposite Reeds World School',
      description:
        'Convenient access to Coimbatore International Airport, the Kalapatti IT corridor, reputed schools, colleges, malls and multi-speciality hospitals.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Infinium+Harmony,+Coimbatore',
    },
  },

  /* ------------------------------ ONGOING ------------------------------- */
  {
    slug: 'infinium-altitude-apartments',

    hero: {
      bannerImage: '/images/projects/infinium-altitude.webp',
      eyebrow: 'INFINIUM ALTITUDE / ONGOING',
      title: 'Rise above.\nLive elevated.',
      location: 'GANAPATHY · SATHY ROAD',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2, 3, 3.5 & 4 BHK apartments',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / ALTITUDE',
      title: 'Designed for a\nlife well lived.',
      description:
        'Contemporary apartments in Ganapathy, with thoughtful home layouts and shared spaces for a fuller everyday life. Signature and Executive towers bring together privacy, comfort and community.',
      stats: [
        { value: '4.13', label: 'ACRES' },
        { value: '232', label: 'APARTMENTS' },
        { value: '50+', label: 'AMENITIES' },
        { value: '2', label: 'RESIDENTIAL TOWERS' },
      ],
      reraNumber: 'RERA: TNRERA/11/BLG/0060/2026',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'A home, considered.',
      image: '/images/projects/infinium-altitude-homes.webp',
      imageAlt: 'Infinium Altitude residences',
      homes: [
        { type: '2 BHK · Executive', area: '1,377 sq.ft.' },
        { type: '3 BHK · Executive', area: '2,137 sq.ft.' },
        { type: '3.5 BHK · Signature', area: '2,537 sq.ft.' },
        { type: '4 BHK · Signature', area: '3,332 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureHref: '/brochures/infinium-altitude.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'More room for life.',
      image: '/images/projects/infinium-altitude-amenities.webp',
      imageAlt: 'Infinium Altitude lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: 'Swimming pool & Jacuzzi' },
        { title: 'Mini theatre & party hall' },
        { title: 'Gym, steam room & sauna' },
        { title: 'Badminton & pickleball' },
        { title: 'Business centre & meeting room' },
        { title: 'Aroma garden & amphitheatre' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Ganapathy, on Sathy\nRoad, Coimbatore',
      description:
        'A residential address on Sathy Road, with apartments in the Signature and Executive towers.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Ganapathy,+Coimbatore',
    },
  },

  {
    slug: 'infinium-lotus-meadows',

    hero: {
      bannerImage: '/images/projects/infinium-lotus-meadows.webp',
      eyebrow: 'INFINIUM LOTUS MEADOWS / ONGOING',
      title: 'Life & serenity\nin full bloom.',
      location: 'SARAVANAMPATTI · COIMBATORE',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments · 3 & 4 BHK villas',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / LOTUS MEADOWS',
      title: 'A blossom of\nbeauty & comfort.',
      description:
        'A calm, serene retreat near CHIL IT Park with 39 villas and 65 apartments around a landscaped heart. Vaastu-friendly homes, 60% open space and a 10,000 sq.ft. clubhouse.',
      stats: [
        { value: '4.21', label: 'ACRES' },
        { value: '104', label: 'VILLAS & APARTMENTS' },
        { value: '50+', label: 'AMENITIES' },
        { value: '60%', label: 'OPEN SPACE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0241/2025',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'Villas & apartments,\nthoughtfully planned.',
      image: '/images/projects/infinium-lotus-meadows-homes.webp',
      imageAlt: 'Infinium Lotus Meadows villas and apartments',
      homes: [
        { type: '3 BHK · Villa', area: '2,247 sq.ft.' },
        { type: '4 BHK · Villa', area: '3,363 sq.ft.' },
        { type: '2 BHK · Apartment', area: '1,380 sq.ft.' },
        { type: '3 BHK · Apartment (Sold out)', area: '2,431 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureHref: 'https://infiniumrealty.com/lotus-final-e-brochure.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Made for every moment.',
      image: '/images/projects/infinium-lotus-meadows-amenities.webp',
      imageAlt: 'Infinium Lotus Meadows lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: '10,000 sq.ft. clubhouse' },
        { title: 'Gym, aerobics lounge & mini theatre' },
        { title: 'Cricket turf, mini soccer & pickleball' },
        { title: 'Business centre & indoor games' },
        { title: 'KOI pond & lotus plaza' },
        { title: 'Rock climbing wall & thematic garden' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Saravanampatti,\nnear CHIL IT Park',
      description:
        'About 2 km from CHIL IT Park off Sathy Main Road, close to KGiSL, KCT Tech Park, reputed schools, hospitals and Prozone Mall.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Infinium+Lotus+Meadows,+Coimbatore',
    },
  },

  {
    slug: '4bhk-villas-for-sale-coimbatore-central-16',

    hero: {
      bannerImage: '/images/projects/infinium-central-16.webp',
      eyebrow: 'INFINIUM CENTRAL 16 / ONGOING',
      title: 'Live where\nlegends were made.',
      location: 'RAMANATHAPURAM · TRICHY ROAD',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '4 BHK ultra luxurious villas',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / CENTRAL 16',
      title: 'On the grounds of\nCentral Studios.',
      description:
        'Sixteen Mediterranean-inspired villas on the site of the historic Central Studios, designed for indoor-outdoor living, generous spaces and plenty of natural light.',
      stats: [
        { value: '1.42', label: 'ACRES' },
        { value: '16', label: 'VILLAS' },
        { value: '55%', label: 'OPEN SPACE' },
        { value: '100%', label: 'VAASTU COMPLIANT' },
      ],
      reraNumber: 'RERA: TN/11/building/00261/2023',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'Sixteen villas.\nSixteen families.',
      image: '/images/projects/infinium-central-16-homes.webp',
      imageAlt: 'Infinium Central 16 villas',
      homes: [
        { type: '4 BHK · Villa · 7.4 to 9.4 cents', area: '3,600 to 4,300 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureHref: 'https://infiniumrealty.com/Central_16_Brochure.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Private, and well served.',
      image: '/images/projects/infinium-central-16-amenities.webp',
      imageAlt: 'Infinium Central 16 lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: 'Private home theatre' },
        { title: 'Clubhouse & party hall' },
        { title: 'Gym & indoor games room' },
        { title: 'Landscaped private deck' },
        { title: 'Smart home features' },
        { title: 'Barbeque station & aroma garden' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Ramanathapuram,\noff Trichy Road',
      description:
        'Two minutes off Trichy Road, within five minutes of Singanallur and Ramanathapuram junctions, and ten minutes from the Race Course.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Infinium+Central+16,+Ramanathapuram,+Coimbatore',
    },
  },

  /* ----------------------------- COMPLETED ------------------------------ */
  {
    slug: 'crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',

    hero: {
      bannerImage: '/images/projects/infinium-crimson-crest.webp',
      eyebrow: 'INFINIUM CRIMSON CREST / COMPLETED',
      title: 'Elevate to an\nastounding lifestyle.',
      location: 'PEELAMEDU · COIMBATORE',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / CRIMSON CREST',
      title: 'A home of\nhigher standards.',
      description:
        'Two minutes from Tidel Park in a peaceful, established neighbourhood. Basement + Ground + 5 floors of well-designed 2 & 3 BHK apartments with a vehicle-free podium and a grand clubhouse.',
      stats: [
        { value: '1.50', label: 'ACRES' },
        { value: '130', label: 'APARTMENTS' },
        { value: '40+', label: 'AMENITIES' },
        { value: '15,000', label: 'SQ.FT. CLUBHOUSE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0478/2024',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'Spacious, by design.',
      image: '/images/projects/infinium-crimson-crest-homes.webp',
      imageAlt: 'Infinium Crimson Crest apartments',
      homes: [
        { type: '2 BHK · Apartment', area: '1,225 sq.ft.' },
        { type: '3 BHK · Apartment', area: '1,520 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureHref: 'https://infiniumrealty.com/Infinium-crimson-crest-brochure.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'A clubhouse, and then some.',
      image: '/images/projects/infinium-crimson-crest-amenities.webp',
      imageAlt: 'Infinium Crimson Crest lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: 'Swimming pool & kids pool' },
        { title: 'Mini theatre & party hall' },
        { title: 'Gym & game room' },
        { title: 'Badminton court & turf' },
        { title: 'Rock climbing wall & trampoline' },
        { title: 'Yoga deck & meditation lawn' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Peelamedu, two minutes\nfrom Tidel Park',
      description:
        'Off Avinashi Road, within five minutes of KMCH, Broadway Cinemas and Coimbatore International Airport, with reputed colleges and hospitals nearby.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Infinium+Crimson+Crest,+Coimbatore',
    },
  },

  {
    slug: 'infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',

    hero: {
      bannerImage: '/images/projects/infinium-sky-9.webp',
      eyebrow: 'INFINIUM SKY 9 / COMPLETED',
      title: 'Your every\nwish, granted.',
      location: 'GOLDWINS · AVINASHI ROAD',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      bhkText: '2 & 3 BHK apartments · Sold out',
    },

    overview: {
      eyebrow: 'THE RESIDENCES / SKY 9',
      title: 'Celebrate life’s\nmoments in the clouds.',
      description:
        'A high-rise community on Veeriyampalayam Road, two minutes off Avinashi Road. Basement + Stilt + 9 floors of efficiently planned apartments, with 70% open space and a 10,000 sq.ft. clubhouse. Thank you for the overwhelming response.',
      stats: [
        { value: '2.16', label: 'ACRES' },
        { value: '216', label: 'APARTMENTS' },
        { value: '35', label: 'AMENITIES' },
        { value: '70%', label: 'OPEN SPACE' },
      ],
      reraNumber: 'RERA: TN/11/Building/0515/2024',
    },

    homes: {
      eyebrow: 'THE HOMES',
      title: 'Efficiently planned.',
      image: '/images/projects/infinium-sky-9-homes.webp',
      imageAlt: 'Infinium Sky 9 apartments',
      homes: [
        { type: '2 BHK · Apartment (Sold out)', area: '827 to 1,105 sq.ft.' },
        { type: '3 BHK · Apartment (Sold out)', area: '1,375 sq.ft.' },
      ],
      brochureLabel: 'DOWNLOAD PROJECT BROCHURE ↗',
      brochureHref: 'https://infiniumrealty.com/SKY-9-E-BROCHURE.pdf',
    },

    amenities: {
      eyebrow: 'LIFESTYLE & AMENITIES',
      title: 'Sky-high celebrations.',
      image: '/images/projects/infinium-sky-9-amenities.webp',
      imageAlt: 'Infinium Sky 9 lifestyle and amenities',
      visualLabel: 'OFFICIAL PROJECT VISUAL',
      amenities: [
        { title: 'Swimming pool & kids pool' },
        { title: 'Gym, yoga & aerobics rooms' },
        { title: 'Mini theatre & party hall' },
        { title: 'Football / cricket turf & badminton' },
        { title: 'Walking & jogging track' },
        { title: 'Business centre & rock climbing wall' },
      ],
    },

    neighbourhood: {
      eyebrow: 'THE NEIGHBOURHOOD',
      title: 'Goldwins, two minutes\noff Avinashi Road',
      description:
        'Within five minutes of KMCH and Broadway Cinemas, ten minutes from the airport and Tidel Park, with quick access to the Salem-Kochi Highway.',
      locationLabel: 'COIMBATORE, TAMIL NADU',
      locationHref: 'https://maps.google.com/?q=Infinium+Sky+9,+Coimbatore',
    },
  },
];

export const contact: ContactData = {
    eyebrow: 'GET IN TOUCH',

    heading: {
      lineOne: "Let's Begin a Conversation.",
    },

    description:
      "Every great living experience begins with a conversation. Whether you're exploring a home, discovering our projects or seeking more information, our team is here to help you find the right possibilities.",

    details: [
      {
        id: 1,
        icon: 'location',
        title: 'Location',
        subtitle: 'INFINIUM Corporate Office',
        lines: ['No. 1733/1, 2nd Floor, Trichy Rd,Olympus, Ramanathapuram,Coimbatore - 641 045'],
      },
      {
        id: 2,
        icon: 'email',
        title: 'Email',
        value: 'sales@infiniumrealty.com',
        href: 'mailto:sales@infiniumrealty.com',
      },
    ],

    form: {
      eyebrow: 'Start a Conversation',

      fields: [
        {
          id: 'name',
          label: 'Name',
          placeholder: 'Your Name*',
          type: 'text',
          required: true,
        },
        {
          id: 'email',
          label: 'Email',
          placeholder: 'Email Address*',
          type: 'email',
          required: true,
        },
        {
          id: 'phone',
          label: 'Phone',
          placeholder: 'Phone Number*',
          type: 'tel',
          required: true,
        },
        {
          id: 'subject',
          label: 'Subject',
          placeholder: 'Subject (Optional)',
          type: 'text',
          required: false,
        },
        {
          id: 'message',
          label: 'Message',
          placeholder: "Tell Us What You're Looking For",
          type: 'textarea',
          required: false,
        },
      ],

      button: 'Send Enquiry',
    },
};

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
