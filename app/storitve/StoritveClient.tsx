'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import PageIntro from '@/components/PageIntro';

const services = [
  { title: 'Sodobne poslovne spletne strani', description: 'Individualna zasnova in razvoj z Next.js, React in TypeScript. Hitro delovanje, odzivna postavitev in dobra osnova za nadaljnjo rast.', icon: '01' },
  { title: 'Spletne pristajalne strani', description: 'Osredotočena predstavitev ponudbe, dogodka ali storitve z jasnim naslednjim korakom.', icon: '02' },
  { title: 'Prenova obstoječih strani', description: 'Novi pogled na obstoječo spletno stran — od vizualnega jezika do uporabniške poti.', icon: '03' },
  { title: 'Spletne aplikacije po meri', description: 'Interaktivni uporabniški tokovi, namenske funkcije, portali in API-povezave glede na potrjene potrebe projekta. Zahtevnejše integracije po potrebi izvedemo s strokovnimi partnerji.', icon: '04' },
  { title: 'SEO in dostopnost', description: 'Tehnično premišljena struktura, berljiva vsebina in dobra osnova za iskalnike.', icon: '05' },
  { title: 'Vzdrževanje in izboljšave', description: 'Posodobitve, tehnični popravki in postopna rast, tudi po prvi objavi spletne strani.', icon: '06' },
];

export default function StoritveClient() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main id="main">
      <PageIntro eyebrow="Naše storitve" title="Od spletne predstavitve do uporabne aplikacije." description="Načrtujemo in razvijamo premišljene digitalne rešitve. Za vsak projekt izberemo tehnologijo, funkcionalnosti in strokovnjake, ki jih dejansko potrebuje." />

      {/* Services Grid */}
      <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="bg-white px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <div
          className="pointer-events-none absolute -right-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#416b5920', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.icon}
              className="group relative rounded-[1.75rem] border border-[#dce4d9] bg-white p-8 transition-all duration-300 hover:border hover:shadow-xl"
              style={{ borderColor: '#416b5940', transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <span className="text-xs font-bold tracking-[.2em] text-[#648172]">{service.icon}</span>
              <h2 className="mt-10 text-2xl font-semibold tracking-[-.04em] text-[#293b34]">{service.title}</h2>
              <p className="mt-5 text-sm leading-7 text-[#53675d]">{service.description}</p>
              <Link href="/kontakt" className="mt-8 inline-flex text-sm font-semibold text-[#416b59] underline-offset-4 hover:underline">Pogovor o projektu ↗</Link>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="bg-[#e6eee4] px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        }}
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#293b3420', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div style={{ transitionDelay: '0ms' }}>
            <p className="text-sm font-semibold text-[#416b59]">Izberite pravo izhodišče</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.05em]">Različni projekti. Pristop po meri.</h2>
          </div>
          <Link href="/paketi" className="rounded-full bg-[#416b59] px-8 py-4 text-sm font-semibold text-white hover:bg-[#304f42]" style={{ transitionDelay: '100ms' }}>
            Oglej si pakete ↗
          </Link>
        </div>
      </section>
    </main>
  );
}