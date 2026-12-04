'use client';

import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import { useEffect, useRef, useState } from 'react';
import { COMPANY_INFO } from '@/lib/company-info';
import PageIntro from '@/components/PageIntro';

export default function KontaktClient({ english = false }: { english?: boolean }) {
  const t = (sl: string, en: string) => english ? en : sl;
  const href = (path: string) => english ? englishPath(path) : path;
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
    <main id="main" lang={english ? "en" : "sl"}>
      <PageIntro eyebrow={t("Kontakt", "Contact")} title={t("Povejte kaj o vaši ideji.", "Tell us about your idea.")} description={t("Nova spletna stran, prenova ali projekt po meri? Dobro izhodišče je pogovor o tem, kaj si želite doseči.", "A new website, redesign or bespoke project? A conversation about your goals is a good place to start.")} />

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
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Za začetek", "Getting started")}</p>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-.05em]">{t("Skupaj najdemo pravo smer.", "Let's find the right direction together.")}</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#425b4e]">{t("Pri prvem pogovoru nam pomagajo informacije o dejavnosti, ciljnih obiskovalcih, želenih podstraneh in časovnem okviru. Priprava teh podatkov ni pogoj, je pa dober začetek.", "Information about your business, audience, required pages and timeline helps us start the conversation. You do not need to prepare everything in advance.")}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={href("/storitve")} className="rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">{t("Naše storitve ↗", "Our services ↗")}</Link>
              <Link href={href("/ponudba")} className="rounded-full border border-[#416b59] px-7 py-3 text-sm font-semibold text-[#416b59] hover:bg-white/60">{t("Kako sodelujemo ↗", "How we work ↗")}</Link>
            </div>
          </div>
          <aside className="group relative rounded-[2rem] border border-[#dce4d9] p-9 sm:p-12 overflow-hidden" style={{ transitionDelay: '100ms' }}>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Kontaktni kanal", "Contact details")}</p>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">{t("Pišite nam.", "Email us.")}</h2>
            <p className="mt-6 text-base leading-8 text-[#53675d]">{t("Za povpraševanje, ponudbo ali informacije o projektu nam pošljite e-poštno sporočilo.", "For enquiries, quotes or project information, contact us by email.")}</p>
            <ul className="mt-6 divide-y divide-[#dce4d9]">
              {COMPANY_INFO.contact.emails.map(email => <li key={email}><a href={'mailto:' + email} className="flex items-center justify-between gap-3 py-3 text-base font-semibold text-[#416b59] underline-offset-4 hover:underline"><span className="min-w-0 [overflow-wrap:anywhere]">{email}</span><span aria-hidden="true">↗</span></a></li>)}
            </ul>
            <a href={'mailto:' + COMPANY_INFO.contact.emails.join(',')} className="mt-5 flex w-fit rounded-lg bg-[#20362d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#365245]">{t("Pošljite e-pošto ↗", "Compose an email ↗")}</a>
            <p className="mt-7 text-sm font-medium text-[#416b59]">{t("Lumeli · blagovna znamka Centurion d.o.o.", "Lumeli · A brand of Centurion d.o.o.")}</p>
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
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Čas odziva", "Response time")}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">{t("Do 24 ur", "Within 24 hours")}</h3>
              <p className="mt-2 text-sm text-[#53675d]">{t("Odgovorimo na vaše povpraševanje v enem delovnem dnevu.", "We aim to reply within one working day.")}</p>
            </article>
            <article className="group relative rounded-2xl bg-white p-7 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Prvi pogovor", "Initial conversation")}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">{t("Brez zaveze", "No obligation")}</h3>
              <p className="mt-2 text-sm text-[#53675d]">{t("Pogovor o vašem projektu je brezplačen in neobvezujoč.", "An initial conversation about your project is free and without obligation.")}</p>
            </article>
            <article className="group relative rounded-2xl bg-white p-7 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Lokacija", "Location")}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#20362d]">{t("Slovenija", "Slovenia")}</h3>
              <p className="mt-2 text-sm text-[#53675d]">{t("Delavamo z odjemalci po vsej Sloveniji in tujini.", "We work with clients throughout Slovenia and abroad.")}</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}