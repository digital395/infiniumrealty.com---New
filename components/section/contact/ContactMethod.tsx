import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { contactContent, type ContactMethod } from '@/data/contact';

const icons = { phone: Phone, whatsapp: FaWhatsapp, mail: Mail, map: MapPin };

function MethodCard({ m }: { m: ContactMethod }) {
  const Icon = icons[m.icon];

  return (
    <a
      href={m.href}
      {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex h-full flex-col items-center rounded-2xl border border-[#1b2150]/10 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f4ebe4] text-[#b9825a] transition-colors duration-300 group-hover:bg-[#b9825a] group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </span>

      <h3 className="mt-5 font-serif text-xl text-[#1b2150]">{m.title}</h3>
      <p className="mt-2 max-w-[18rem] text-sm leading-relaxed break-words text-neutral-600">
        {m.value}
      </p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium tracking-widest text-[#b9825a] uppercase">
        {m.cta}
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </a>
  );
}

export default function ContactMethods() {
  const { items } = contactContent.methods;

  return (
    <section className="bg-[#f4ebe4] px-6 pb-10 md:px-10 md:pb-14">
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
        {items.map((m) => (
          <li key={m.id} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
            <MethodCard m={m} />
          </li>
        ))}
      </ul>
    </section>
  );
}
