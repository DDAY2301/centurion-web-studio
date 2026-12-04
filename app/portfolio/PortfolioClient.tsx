'use client';

import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import { useEffect, useRef, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { portfolioProjects, localizePortfolioProject } from '@/lib/portfolio-projects';

export default function PortfolioClient({ english = false }: { english?: boolean }) {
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
    <main id="main" lang={english ? "en" : "sl"} className="bg-[#f8f5ef]">
      {/* Hero Section with Parallax */}
      <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pt-28 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        <div
          className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: '#c9868630', opacity: 0.6 }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: '#416b5920', opacity: 0.4 }}
          aria-hidden="true"
        />
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#416b59]" style={{ transitionDelay: '0ms' }}>{t("Izbrane reference", "Selected projects")}</p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-.07em] sm:text-7xl" style={{ transitionDelay: '100ms' }}>
          {t("Vsaka dobra zgodba ima svojo digitalno podobo", "Every great story has its own digital identity")}<span className="text-[#c98686]">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-[#53675d]" style={{ transitionDelay: '200ms' }}>
          {t("Štirje različni projekti, štiri različna izhodišča. Oglejte si njihove predstavitve in obiščite resnične spletne strani.", "Four different projects, four different starting points. Explore their case studies and visit the live websites.")}
        </p>
      </section>

      {/* Projects Grid */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="border-t border-[#e1e5dd] bg-white px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        }}
      >
        <div
          className="pointer-events-none absolute -right-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#c9868620', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2" style={{ transitionDelay: '100ms' }}>
          {portfolioProjects.map((project, index) => <ProjectCard key={project.slug} project={localizePortfolioProject(project, english)} number={index + 1} english={english} />)}
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={(el) => { sectionRefs.current[2] = el; }}
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-7 px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s',
        }}
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: '#416b5920', opacity: 0.4 }}
          aria-hidden="true"
        />
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-.05em] sm:text-4xl" style={{ transitionDelay: '0ms' }}>
          {t("Naslednji projekt bi lahko bil vaš.", "Your project could be next.")}
        </h2>
        <Link href={href("/kontakt")} className="rounded-full bg-[#416b59] px-8 py-4 text-sm font-semibold text-white hover:bg-[#304f42]" style={{ transitionDelay: '100ms' }}>
          {t("Začnimo pogovor ↗", "Let's start a conversation ↗")}
        </Link>
      </section>
    </main>
  );
}