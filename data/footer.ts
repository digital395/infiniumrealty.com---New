import type { ReactNode } from 'react';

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
    { label: 'CONTACT', href: '/contact' },
  ],

  sections: [
    {
      title: 'CONFIGURATION',
      items: [
        { label: '2 BHK Flats in Coimbatore', href: '/2-bhk-flats-in-coimbatore' },
        { label: '3 BHK Flats in Coimbatore', href: '/3-bhk-flats-in-coimbatore' },
        { label: '4 BHK Apartments in Coimbatore', href: '/4-bhk-apartments-in-coimbatore' },
        { label: '2 & 3 BHK Apartments', href: '/2-3-bhk-apartments' },
        { label: '3 & 4 BHK Villas', href: '/3-4-bhk-villas' },
        { label: 'Luxury Villas in Coimbatore', href: '/luxury-villas-in-coimbatore' },
        {
          label: 'Retirement Apartments in Coimbatore',
          href: '/retirement-apartments-in-coimbatore',
        },
      ],
      secondary: {
        title: 'VILLAS',
        items: [
          { label: 'Villas in Coimbatore', href: '/villas-in-coimbatore' },
          { label: 'Luxury Villas in Coimbatore', href: '/luxury-villas-in-coimbatore' },
          { label: '3 BHK Villas in Coimbatore', href: '/3-bhk-villas-in-coimbatore' },
          { label: '4 BHK Villas in Coimbatore', href: '/4-bhk-villas-in-coimbatore' },
          { label: 'Villas in Saravanampatti', href: '/villas-in-saravanampatti' },
          { label: 'Villas off Avinashi Road', href: '/villas-off-avinashi-road' },
          { label: 'Villas in Ramanathapuram', href: '/villas-in-ramanathapuram' },
        ],
      },
    },
    {
      title: 'APARTMENTS',
      items: [
        { label: 'Apartments in Coimbatore', href: '/apartments-in-coimbatore' },
        { label: 'Apartments in Ganapathy', href: '/apartments-in-ganapathy' },
        { label: 'Apartments on Sathy Road', href: '/apartments-on-sathy-road' },
        { label: 'Apartments in Saravanampatti', href: '/apartments-in-saravanampatti' },
        { label: 'Apartments in Peelamedu', href: '/apartments-in-peelamedu' },
        { label: 'Apartments in Goldwins', href: '/apartments-in-goldwins' },
        { label: 'Apartments off Avinashi Road', href: '/apartments-off-avinashi-road' },
        { label: 'Apartments in Ramanathapuram', href: '/apartments-in-ramanathapuram' },
      ],
      secondary: {
        title: 'PROJECTS',
        items: [
          { label: 'Infinium Harmony', href: '/projects/infinium-harmony' },
          { label: 'Infinium Altitude', href: '/projects/infinium-altitude' },
          { label: 'Infinium Lotus Meadows', href: '/projects/infinium-lotus-meadows' },
          { label: 'Infinium Central 16', href: '/projects/infinium-central-16' },
          { label: 'Infinium Onelife', href: '/projects/infinium-onelife' },
          { label: 'Infinium Crimson Crest', href: '/projects/infinium-crimson-crest' },
          { label: 'Infinium Sky 9', href: '/projects/infinium-sky-9' },
        ],
      },
    },
    {
      title: 'PROPERTY & LIFESTYLE SEARCHES',
      items: [
        { label: 'Premium Apartments in Coimbatore', href: '#' },
        { label: 'Luxury Homes in Coimbatore', href: '#' },
        { label: 'Gated Community Apartments', href: '#' },
        { label: 'Gated Community Villas', href: '#' },
        { label: 'Active Retirement Community', href: '#' },
        { label: 'Retirement Homes in Coimbatore', href: '#' },
      ],
    },
    {
      title: 'QUICK LINKS',
      links: [
        { label: 'HOME', href: '/' },
        { label: 'ABOUT INFINIUM', href: '/about-us' },
        { label: 'OUR PHILOSOPHY', href: '/our-philosophy' },
        { label: 'OUR PROJECTS', href: '/projects' },
        { label: 'ONGOING PROJECTS', href: '/projects/ongoing' },
        { label: 'UPCOMING PROJECTS', href: '/projects/upcoming' },
        { label: 'MEDIA & UPDATES', href: '/media' },
        { label: 'CAREERS', href: '/careers' },
        { label: 'CONTACT US', href: '/contact' },
      ],
    },
    {
      title: 'COMMUNITY LINKS',
      links: [
        { label: 'OUR COMMUNITIES', href: '/communities' },
        { label: 'LIFESTYLE & AMENITIES', href: '/lifestyle-amenities' },
        { label: 'NEIGHBOURHOOD GUIDE', href: '/neighbourhood-guide' },
        { label: 'COMMUNITY LIVING', href: '/community-living' },
        { label: 'RESIDENT BENEFITS', href: '/resident-benefits' },
        { label: 'FAQS', href: '/faqs' },
        { label: 'CUSTOMER SUPPORT', href: '/customer-support' },
        { label: 'ENQUIRY & ASSISTANCE', href: '/contact' },
      ],
    },
  ],

  contact: {
    title: 'GET IN TOUCH',
    details: [
      {
        label: 'Email',
        value: 'enquiry@******.in',
        href: 'mailto:enquiry@infinium.in',
      },
      {
        label: 'Contact',
        value: '+91 7045337733',
        href: 'tel:+917045337733',
      },
      {
        label: 'Contact',
        value: '+91 7045337733',
        href: 'tel:+917045337733',
      },
    ],
  },

  ongoingLink: {
    label: 'ONGOING - APARTMENTS',
    href: '/projects/ongoing',
  },

  socialLinks: [
    {
      name: 'Facebook',
      href: '#',
      icon: 'facebook',
    },
    {
      name: 'Instagram',
      href: '#',
      icon: 'instagram',
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: 'linkedin',
    },
    {
      name: 'YouTube',
      href: '#',
      icon: 'youtube',
    },
  ],

  policies: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Cookies Policy', href: '/cookies-policy' },
  ],

  copyright: '©2026 INFINIUM REALTY. ALL RIGHTS RESERVED.',
  credit: 'Site by DCI',
};
