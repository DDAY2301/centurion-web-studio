'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import PageIntro from '@/components/PageIntro';

export default function KontaktClient() {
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
      <PageIntro eyebrow="Kontakt" title="Povejte kaj o vaši ideji." description="Nova spletna stran, prenova ali projekt po meri? Dobro izhodišče je pogovor o tem, kaj si želite doseči." />

      {/* Contact Section */}
      <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="bg-white px-5 py-24 sm:px-8 relative overflow-hidden"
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
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="group relative rounded-[2rem] bg-[#e3ede3] p-9 sm:p-12 overflow-hidden" style={{ transitionDelay: '0ms' }}>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">Za začetek</p>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-.05em]">Skupaj najdemo pravo smer.</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#425b4e]">Pri prvem pogovoru nam pomagajo informacije o dejavnosti, ciljnih obiskovalcih, želenih podstraneh in časovnem okviru. Priprava teh podatkov ni pogoj, je pa dober začetek.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/storitve" className="rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">Naše storitve ↗</Link>
              <Link href="/ponudba" className="rounded-full border border-[#416b59] px-7 py-3 text-sm font-semibold text-[#416b59] hover:bg-white/60">Kako sodelujemo ↗</Link>
            </div>
          </div>
          <aside className="group relative rounded-[2rem] border border-[#dce4d9] p-9 sm:p-12 overflow-hidden" style={{ transitionDelay: '100ms' }}>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">Kontaktni kanal</p>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Pišite nam.</h2>
            <p className="mt-6 text-base leading-8 text-[#53675d]">Za povpraševanje, ponudbo ali informacije o projektu nam pošljite e-poštno sporočilo.</p>
            <a href="mailto:centurion@klemec.org" className="mt-6 inline-block break-all text-lg font-semibold text-[#416b59] underline underline-offset-4">centurion@klemec.org</a>
            <a href="mailto:dan.grmusa@gmail.com" className="mt-2 inline-block break-all text-lg font-semibold text-[#416b59] underline underline-offset-4">dan.grmusa@gmail.com</a>
            <a href="mailto:centurion@klemec.org,dan.grmusa@gmail.com" className="mt-5 flex w-fit rounded-lg bg-[#20362d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#365245]">Pošljite e-pošto ↗</a>
            <p className="mt-7 text-sm font-medium text-[#416b59]">Lumeli · blagovna znamka Centurion d.o.o.</p>
          </aside>
        </div>
      </section>

      {/* Additional Info Section */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="bg-[#f6f3ec] px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        }}
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#20362d20', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-3">
            <article className="group relative rounded-2xl bg-white p-7 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">Čas odziva</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">Do 24 ur</h3>
              <p className="mt-2 text-sm text-[#53675d]">Odgovorimo na vaše povpraševanje v enem delovnem dnevu.</p>
            </article>
            <article className="group relative rounded-2xl bg-white p-7 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">Prvi pogovor</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">Brez zaveze</h3>
              <p className="mt-2 text-sm text-[#53675d]">Pogovor o vašem projektu je brezplačen in neobvezujoč.</p>
            </article>
            <article className="group relative rounded-2xl bg-white p-7 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">Lokacija</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">Slovenija</h3>
              <p className="mt-2 text-sm text-[#53675d]">Delavamo z odjemalci po vsej Sloveniji in tujini.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}