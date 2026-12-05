import { enquiryContent, footerContent } from '../unused/site';

export type BreadcrumbItem = { label: string; href?: string };

export type ContactMethod = {
  id: string;
  icon: 'phone' | 'whatsapp' | 'mail' | 'map';
  title: string;
  value: string;
  cta: string;
  href: string;
  external?: boolean;
};

export type FaqItem = { q: string; a: string };

// First number only, as digits with country code: "+91 97870 10000 / 0422 3524400" -> "919787010000"
function toDial(raw: string): string {
  const first = raw.split(/[\/,;|]/)[0];
  const digits = first.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits; // add India's code to a bare 10-digit number
}

const phone = footerContent.getInTouch.phones[0];
const dial = toDial(phone);
const mapQuery = encodeURIComponent(enquiryContent.address);

export const contactContent = {
  title: 'Contact US',

  hero: {
    title: 'Contact US',
    backgroundImage: '/images/common/hero.jpg',
    mobileBackgroundImage: '/images/common/hero.jpg',
    homeLabel: 'Home',
    homeHref: '/',
    breadcrumbs: [
      {
        label: 'Contact US',
        href: '/contact-us',
      },
    ],
  },
  breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Contact' }] as BreadcrumbItem[],

  seo: {
    title: 'Contact Us | Infinium Realty',
    description:
      'Get in touch with Infinium Realty, Coimbatore. Talk to our team about apartments and villas in Coimbatore.',
  },

  intro: {
    label: 'Contact Infinium',
    heading: ['Your next chapter', 'starts with a conversation.'],
    subheading: 'Endlessly yours. A home for every version of your tomorrow.',
  },

  methods: {
    items: [
      {
        id: 'call',
        icon: 'phone',
        title: 'Call us',
        value: phone,
        cta: 'Call now',
        href: `tel:+${dial}`,
      },
      {
        id: 'whatsapp',
        icon: 'whatsapp',
        title: 'WhatsApp',
        value: 'Message our team directly',
        cta: 'Start chat',
        href: `https://wa.me/${dial}`,
        external: true,
      },
      {
        id: 'email',
        icon: 'mail',
        title: 'Email us',
        value: enquiryContent.email,
        cta: 'Send email',
        href: `mailto:${enquiryContent.email}`,
      },
      {
        id: 'visit',
        icon: 'map',
        title: 'Visit us',
        value: enquiryContent.address,
        cta: 'Get directions',
        href: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
        external: true,
      },
    ] as ContactMethod[],
  },

  enquiry: {
    heading: 'Let Our Team Help Plan Your Perfect Stay',
    description:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    source: 'contact-page',
  },

  office: {
    label: 'Visit our office',
    heading: 'Find us in Ramanathapuram',
    address: enquiryContent.address,
    directionsLabel: 'Get directions',
    directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
    // Simple embed built from the address. For an exact pin, use Google Maps > Share > Embed a map
    // and paste that iframe's src here instead.
    mapEmbedSrc: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
    // Add your real hours to show them, e.g. ["Mon to Sat: 9:30 AM to 6:30 PM"].
    // While empty, the hours block is hidden.
    hours: [] as string[],
  },

  faq: {
    label: 'Good to know',
    heading: 'Frequently asked questions',
    items: [
      {
        q: 'Which projects does Infinium currently offer?',
        a: 'Our portfolio includes Infinium Altitude, Infinium Lotus Meadows, Infinium Central 16, Infinium Crimson Crest and Infinium Sky 9. Send us an enquiry and our team will share details for the one that suits you.',
      },
      {
        q: 'Where are your projects located?',
        a: 'Across Coimbatore, including Ganapathy (Sathy Main Road), Saravanampatti, Ramanathapuram, Peelamedu and Goldwins.',
      },
      {
        q: 'How do I arrange a site visit?',
        a: 'Fill in the enquiry form above, call us or message us on WhatsApp, and tell us which project you would like to see. Our team will confirm a convenient time.',
      },
      {
        q: 'Do you help with home loans?',
        a: 'Yes. Our team provides documentation support to help buyers through bank approvals.',
      },
    ] as FaqItem[],
  },
};
