'use client';

import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import { useEffect, useRef, useState } from 'react';
import PageIntro from '@/components/PageIntro';

export default function AboutClient({ english = false }: { english?: boolean }) {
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
      <PageIntro eyebrow={t("O Lumeli", "About Lumeli")} title={t("Majhne podrobnosti. Velika razlika.", "Small details. A big difference.")} description={t("Lumeli je kreativni digitalni studio pod okriljem Centurion d.o.o., usmerjen v premišljene spletne predstavitve in uporabne digitalne rešitve.", "Lumeli is a creative digital studio operated by Centurion d.o.o., focused on thoughtful websites and useful digital solutions.")} />

      {/* Philosophy Section */}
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
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="group relative flex min-h-[350px] items-center rounded-[2.5rem] bg-[#e2eade] p-12 overflow-hidden" style={{ transitionDelay: '0ms' }}>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
            <p className="max-w-lg text-5xl font-semibold leading-tight tracking-[-.07em] text-[#416b59] relative z-10">Lovely design.<br />Clever technology<span className="text-[#c98686]">.</span></p>
          </div>
          <div style={{ transitionDelay: '100ms' }}>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]">{t("Naš pristop", "Our approach")}</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-.05em]">{t("Oblikovanje mora nekaj povedati. Tehnologija mora nekaj omogočiti.", "Design should communicate. Technology should make things possible.")}</h2>
            <p className="mt-7 text-base leading-8 text-[#53675d]">{t("Verjamemo v preprosto komunikacijo, pregledno strukturo in rešitve, ki jih je lepo uporabljati. Izhajamo iz ciljev projekta in vsebine, ne iz pripravljenih predlog.", "We believe in clear communication, intuitive structure and solutions that are a pleasure to use. We start with the project's goals and content, not a template.")}</p>
            <Link href={href("/portfolio")} className="mt-8 inline-flex text-sm font-semibold text-[#416b59] underline-offset-4 hover:underline">{t("Poglejte naše reference ↗", "Explore our work ↗")}</Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        aria-labelledby="lumeli-team"
        className="border-t border-[#d9ded4] bg-[#f6f3ec] px-5 py-16 sm:px-8 sm:py-24 relative overflow-hidden"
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
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]" style={{ transitionDelay: '0ms' }}>{t("O podjetju", "Our company")}</p>
          <h2 id="lumeli-team" className="mt-4 text-4xl font-semibold tracking-[-.05em] text-[#20362d]" style={{ transitionDelay: '100ms' }}>{t("Ljudje za Lumeli.", "The people behind Lumeli.")}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#53675d]" style={{ transitionDelay: '200ms' }}>{t("Lumeli je digitalni studio pod okriljem družbe Centurion d.o.o.", "Lumeli is a digital studio operated by Centurion d.o.o.")}</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2" style={{ transitionDelay: '300ms' }}>
            <article className="group relative rounded-2xl border border-[#d9ded4] bg-white p-7 sm:p-9 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <h3 className="text-2xl font-semibold tracking-[-.035em] text-[#20362d]">Maj Klemec</h3>
              <p className="mt-3 text-sm font-semibold text-[#416b59]">{t("Direktor Centurion d.o.o.", "Director of Centurion d.o.o.")}</p>
            </article>
            <article className="group relative rounded-2xl border border-[#d9ded4] bg-white p-7 sm:p-9 overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: '#416b59' }} />
              <h3 className="text-2xl font-semibold tracking-[-.035em] text-[#20362d]">Dan F. Grmuša</h3>
              <p className="mt-3 text-sm font-semibold text-[#416b59]">Marketing Consultant &amp; Client Relations</p>
              <p className="mt-3 text-sm leading-6 text-[#53675d]">{t("Svetovanje na področju marketinga in odnosi s strankami.", "Marketing consultancy and client relations.")}</p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={(el) => { sectionRefs.current[2] = el; }}
        className="bg-[#edf2e9] px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s',
        }}
      >
        <div
          className="pointer-events-none absolute -right-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#c9868620', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8">
          <h2 className="max-w-xl text-4xl font-semibold tracking-[-.05em]" style={{ transitionDelay: '0ms' }}>{t("Imate projekt, pri katerem lahko pomagamo?", "Have a project we can help with?")}</h2>
          <Link href={href("/kontakt")} className="rounded-full bg-[#416b59] px-8 py-4 text-sm font-semibold text-white hover:bg-[#304f42]" style={{ transitionDelay: '100ms' }}>{t("Kontakt ↗", "Contact ↗")}</Link>
        </div>
      </section>
    </main>
  );
}