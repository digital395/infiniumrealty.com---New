import type { ReactNode } from 'react';

const BASE = 'https://infiniumrealty.com';

// Project URLs (taken from infiniumrealty.com)
const PROJECT = {
  harmony: '/projects/infinium-harmony',
  altitude: '/projects/infinium-altitude-apartments',
  lotusMeadows: '/projects/infinium-lotus-meadows',
  central16: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
  crimsonCrest: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  sky9: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
  onelife: 'https://onelifehomes.com/',
};

export const footerData = {
  backgroundImage: '/images/common/footer-bg.jpg',

  logo: {
    src: '/logo/logo-white.png',
    alt: 'Infinium',
  },

  navigation: [
    { label: 'HOME', href: '/' },
    { label: 'ABOUT', href: '/about-us' },
    { label: 'PROJECTS', href: '/projects' },
    { label: 'CONTACT', href: '/contact-us' },
  ],

  sections: [
    {
      title: 'CONFIGURATION',
      items: [
        { label: '2 BHK Flats in Coimbatore', href: PROJECT.altitude },
        { label: '3 BHK Flats in Coimbatore', href: PROJECT.altitude },
        { label: '4 BHK Apartments in Coimbatore', href: PROJECT.altitude },
        { label: '2 & 3 BHK Apartments', href: PROJECT.lotusMeadows },
        { label: '3 & 4 BHK Villas', href: PROJECT.lotusMeadows },
        { label: 'Luxury Villas in Coimbatore', href: PROJECT.central16 },
        {
          label: 'Retirement Apartments in Coimbatore',
          href: PROJECT.onelife,
        },
      ],
      secondary: {
        title: 'VILLAS',
        items: [
          { label: 'Villas in Coimbatore', href: '/projects' },
          { label: 'Luxury Villas in Coimbatore', href: PROJECT.central16 },
          { label: '3 BHK Villas in Coimbatore', href: PROJECT.harmony },
          { label: '4 BHK Villas in Coimbatore', href: PROJECT.central16 },
          { label: 'Villas in Saravanampatti', href: PROJECT.lotusMeadows },
          { label: 'Villas off Avinashi Road', href: PROJECT.harmony },
          { label: 'Villas in Ramanathapuram', href: PROJECT.central16 },
        ],
      },
    },
    {
      title: 'APARTMENTS',
      items: [
        { label: 'Apartments in Coimbatore', href: '/projects' },
        { label: 'Apartments in Ganapathy', href: PROJECT.altitude },
        { label: 'Apartments on Sathy Road', href: PROJECT.altitude },
        { label: 'Apartments in Saravanampatti', href: PROJECT.lotusMeadows },
        { label: 'Apartments in Peelamedu', href: PROJECT.crimsonCrest },
        { label: 'Apartments in Goldwins', href: PROJECT.sky9 },
        { label: 'Apartments off Avinashi Road', href: PROJECT.sky9 },
        { label: 'Apartments in Ramanathapuram', href: '/projects' },
      ],
      secondary: {
        title: 'PROJECTS',
        items: [
          { label: 'Infinium Harmony', href: PROJECT.harmony },
          { label: 'Infinium Altitude', href: PROJECT.altitude },
          { label: 'Infinium Lotus Meadows', href: PROJECT.lotusMeadows },
          { label: 'Infinium Central 16', href: PROJECT.central16 },
          { label: 'Infinium Onelife', href: PROJECT.onelife },
          { label: 'Infinium Crimson Crest', href: PROJECT.crimsonCrest },
          { label: 'Infinium Sky 9', href: PROJECT.sky9 },
        ],
      },
    },
    {
      title: 'PROPERTY & LIFESTYLE SEARCHES',
      items: [
        { label: 'Premium Apartments in Coimbatore', href: '/projects' },
        { label: 'Luxury Homes in Coimbatore', href: PROJECT.central16 },
        { label: 'Gated Community Apartments', href: '/projects' },
        { label: 'Gated Community Villas', href: '/projects' },
        { label: 'Active Retirement Community', href: PROJECT.onelife },
        { label: 'Retirement Homes in Coimbatore', href: PROJECT.onelife },
      ],
    },
    {
      title: 'QUICK LINKS',
      links: [
        { label: 'HOME', href: '/' },
        { label: 'ABOUT US', href: '/about-us' },
        { label: 'TEAM', href: '/team' },
        { label: 'OUR PROJECTS', href: '/projects' },
        { label: 'BLOGS', href: '/blogs' },
        { label: 'AWARDS', href: '/awards' },
        { label: 'TESTIMONIALS', href: '/testimonials' },
        { label: 'CAREERS', href: 'https://in.indeed.com/cmp/Infinium-Developers/jobs' },
        { label: 'CONTACT US', href: '/contact-us' },
      ],
    },
    {
      title: 'COMMUNITY LINKS',
      links: [
        { label: 'INFINIHOME', href: '/infinium' },
        { label: 'INFINIUM ALTITUDE', href: PROJECT.altitude },
        { label: 'INFINIUM HARMONY', href: PROJECT.harmony },
        { label: 'INFINIUM CENTRAL 16', href: PROJECT.central16 },
        { label: 'INFINIUM LOTUS MEADOWS', href: PROJECT.lotusMeadows },
        { label: 'ONELIFE HOMES', href: PROJECT.onelife },
        { label: 'ENQUIRY & ASSISTANCE', href: '/contact-us' },
      ],
    },
  ],

  contact: {
    title: 'GET IN TOUCH',
    address: [
      'No. 1733/1, 2nd Floor, Trichy Rd,',
      'Olympus, Ramanathapuram,',
      'Coimbatore - 641 045',
    ],
    details: [
      {
        label: 'Email',
        value: 'sales@infiniumrealty.com',
        href: 'mailto:sales@infiniumrealty.com',
      },
      {
        label: 'Contact',
        value: '+91 97870 10000',
        href: 'tel:+919787010000',
      },
      {
        label: 'Contact',
        value: '0422 3524400',
        href: 'tel:+914223524400',
      },
    ],
    whatsapp: {
      label: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20interested%20in%20the%20project',
    },
  },

  ongoingLink: {
    label: 'ONGOING - APARTMENTS',
    href: '/projects',
  },

  socialLinks: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/InfiniumDevelopers',
      icon: 'facebook',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/infiniumdevelopers/',
      icon: 'instagram',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/infinium-developers/',
      icon: 'linkedin',
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@InfiniumDevelopers',
      icon: 'youtube',
    },
    {
      name: 'X (Twitter)',
      href: 'https://twitter.com/infinium_realty',
      icon: 'twitter',
    },
  ],

  policies: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],

  copyright: `©${new Date().getFullYear()} INFINIUM REALTY. ALL RIGHTS RESERVED.`,
  credit: 'Site by DCI',
};
