'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import PageIntro from '@/components/PageIntro';
import { CAMPAIGN, isCampaignActive } from '@/lib/campaign';

const packages = [
  { title: 'Start', subtitle: 'Za prvi korak v splet', summary: 'Jasna in privlačna spletna predstavitev za manjše projekte.', features: ['Osnovna vsebinska struktura', 'Odzivna oblikovna izvedba', 'Priprava za objavo'] },
  { title: 'Business', subtitle: 'Za podjetja v razvoju', summary: 'Večstranska predstavitev s poudarkom na storitvah in uporabniški poti.', features: ['Načrtovanje informacij', 'Več vsebinskih podstrani', 'Osnova tehničnega SEO', 'Preverjanje na različnih napravah'] },
  { title: 'Custom', subtitle: 'Za posebne zamisli', summary: 'Rešitve, ki potrebujejo lasten pristop in prilagojene funkcionalnosti.', features: ['Razvoj po dogovorjenem obsegu', 'Uporabniški tokovi po meri', 'Postopna nadgradnja projekta'] },
];

export default function PaketiClient() {
  const active = isCampaignActive();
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
      <PageIntro eyebrow="Paketi" title="Pravo izhodišče za vsako idejo." description="Obseg in cena se določita glede na cilje projekta. Spodnji paketi predstavljajo različne tipe sodelovanja, ne vnaprej določene ponudbe." />
      {active && <div className="bg-[#293b34] px-5 py-7 text-center text-sm leading-7 text-white sm:px-8"><strong>Black Friday −30 %</strong> na vse pakete Lumeli do {CAMPAIGN.endLabel}. Koda: <strong>{CAMPAIGN.code}</strong>. <Link href="/kuponi" className="ml-2 underline underline-offset-4">Oglej si kupone ↗</Link></div>}

      {/* Packages Grid */}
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
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {packages.map((item, index) => (
            <article
              key={item.title}
              className={`group relative flex flex-col rounded-[2rem] border p-8 transition-all duration-300 hover:border hover:shadow-xl ${index === 1 ? 'border-[#94b4a0] bg-[#edf3eb]' : 'border-[#dce4d9] bg-white'}`}
              style={{ borderColor: index === 1 ? '#94b4a080' : '#416b5940', transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: index === 1 ? '#94b4a0' : '#416b59' }} />
              <p className="text-xs font-bold uppercase tracking-[.19em] text-[#648172]">{item.subtitle}</p>
              {active && <p className="mt-5 inline-flex w-fit rounded-full bg-[#416b59] px-3 py-1 text-xs font-bold text-white">−{CAMPAIGN.discountPercent} % Black Friday</p>}
              <h2 className="mt-6 text-4xl font-semibold tracking-[-.06em]">{item.title}<span className="text-[#c98686]">.</span></h2>
              <p className="mt-5 min-h-24 text-sm leading-7 text-[#53675d]">{item.summary}</p>
              {active && <p className="mt-2 text-xs leading-5 text-[#53675d]">Popust se obračuna od dogovorjene cene storitev; brez izmišljenih izhodiščnih cen.</p>}
              <ul className="my-8 flex-1 space-y-4 border-t border-[#dce4d9] pt-7">
                {item.features.map((feature) => <li key={feature} className="flex gap-3 text-sm text-[#425b4e]"><span className="text-[#416b59]" aria-hidden="true">✓</span>{feature}</li>)}
              </ul>
              <Link href="/kontakt" className="rounded-full bg-[#416b59] px-6 py-3 text-center text-sm font-semibold text-white hover:bg-[#304f42]">Pogovorimo se ↗</Link>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 relative overflow-hidden"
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
        <h2 className="text-3xl font-semibold tracking-[-.05em]" style={{ transitionDelay: '0ms' }}>Želite bolj prilagojeno rešitev?</h2>
        <p className="mt-4 max-w-xl leading-8 text-[#53675d]" style={{ transitionDelay: '100ms' }}>Poglejte še, kako pripravimo ponudbo, in izberimo obseg, ki ima za vas največ smisla.</p>
        <Link href="/ponudba" className="mt-7 inline-flex rounded-full border border-[#416b59] px-7 py-3 text-sm font-semibold text-[#416b59] hover:bg-[#dce9df]" style={{ transitionDelay: '200ms' }}>Kako poteka ponudba ↗</Link>
      </section>
    </main>
  );
}