// data/navbar.ts

export type NavItem = {
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly NavItem[];
  readonly variant?: 'dropdown' | 'mega-menu';
};

export type FeaturedProject = {
  readonly label: string;
  readonly location: string;
  readonly image: string;
  readonly href: string;
};

export const navbarData = {
  logo: {
    src: '/logo/logo-color.png',
    alt: 'Infinium Realty',
    href: '/',
    width: 170,
    height: 58,
  },

  /*
   * ONLY these items stay directly visible in the navbar.
   */
  navigation: [
    {
      label: 'Home',
      href: '/',
    },

    {
      label: 'About',
      variant: 'dropdown',
      children: [
        {
          label: 'About Us',
          href: '/about-us',
        },
        {
          label: 'Leadership',
          href: '/leadership',
        },
      ],
    },

    {
      label: 'Infinihome',
      href: '/infinihome',
    },

    {
      label: 'Projects',
      href: '/projects',
      variant: 'mega-menu',
      children: [
        {
          label: 'Ongoing Projects',
          children: [
            {
              label: 'Harmony - Avinashi Road',
              href: '/projects/infinium-harmony',
            },
            {
              label: 'Onelife – Vedapatti',
              href: 'https://onelifehomes.com/vedapatti/',
            },
            {
              label: 'Altitude – Ganapathy',
              href: '/projects/infinium-altitude-apartments',
            },
            {
              label: 'Lotus Meadows – Saravanampatti',
              href: '/projects/infinium-lotus-meadows',
            },
            {
              label: 'Central 16 – Ramanathapuram',
              href: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
            },
          ],
        },

        {
          label: 'Upcoming Projects',
          children: [
            {
              label: 'Infinium SHIS',
            },
          ],
        },

        {
          label: 'Completed Projects',
          children: [
            {
              label: 'Crimson Crest – Peelamedu',
              href: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
            },
            {
              label: 'Sky 9 – Goldwins',
              href: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
            },
          ],
        },
      ],
    },
    {
      label: 'NRI',
      href: '/nri',
    },
    {
      label: 'Contact',
      href: '/contact-us',
    },
  ] satisfies readonly NavItem[],

  /*
   * These items are deliberately INSIDE the MENU overlay.
   */
  menuNavigation: [
    {
      label: 'Testimonial',
      href: '/testimonials',
    },
    {
      label: 'Blog',
      href: '/blogs',
    },
    {
      label: 'Awards',
      href: '/awards',
    },
    {
      label: 'Careers',
      href: '/careers',
    },
  ] satisfies readonly NavItem[],

  /*
   * These are the two project cards shown in the large menu.
   *
   * Change only the image paths if your project images are stored
   * somewhere else.
   */
  featuredProjects: [
    {
      label: 'Harmony',
      location: 'Avinashi Road, Coimbatore',
      image: '/images/common/navbar/harmony.webp',
      href: '/projects/infinium-harmony',
    },
    {
      label: 'Altitude',
      location: 'Ganapathy, Coimbatore',
      image: '/images/common/navbar/altitude.jpeg',
      href: '/projects/infinium-altitude-apartments',
    },
  ] satisfies readonly FeaturedProject[],

  enquiry: {
    label: 'Enquire',
    href: '/contact',
    ariaLabel: 'Enquire with Infinium Realty',
  },

  accessibility: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    openDropdown: 'Show navigation options',
    closeDropdown: 'Hide navigation options',
    visitItem: 'Visit navigation item',
  },
};
