'use client';

import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import { useEffect, useRef, useState } from 'react';
import type { PortfolioProject } from '@/lib/portfolio-projects';

interface CaseStudyPageProps {
  project: PortfolioProject;
  english?: boolean;
}

export default function CaseStudyPage({ project, english = false }: CaseStudyPageProps) {
  const t = (sl: string, en: string) => english ? en : sl;
  const portfolioHref = english ? englishPath('/portfolio') : '/portfolio';
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  const accentColors = {
    sage: '#7d9f8a',
    ink: '#2d3a45',
    rose: '#c98686',
    lavender: '#a898c4',
  };
  const accent = accentColors[project.accent] || accentColors.sage;

  return (
    <main id="main" lang={english ? "en" : "sl"} className="bg-[#f8f5ef] text-[#293b34] min-h-screen">
      {/* Hero Section with Parallax */}
      <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24 overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
        }}
      >
        {/* Decorative accents */}
        <div
          className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: accent + '40', opacity: 0.6 }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: accent + '30', opacity: 0.4 }}
          aria-hidden="true"
        />

        <Link href={portfolioHref} className="inline-flex items-center gap-2 text-sm font-semibold text-[#416b59] underline-offset-4 hover:underline mb-8" style={{ transitionDelay: '0ms' }}>
          ← {t('Vse reference', 'All projects')}
        </Link>
        <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div style={{ transitionDelay: '100ms' }}>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[.19em]" style={{ color: accent }}>
              {project.category}
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-7xl">
              {project.name}<span style={{ color: accent }}>.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-[#53675d]">{project.introduction}</p>
          </div>
          <div className="rounded-3xl border border-[#dce4d9] bg-white p-7 relative overflow-hidden" style={{ transitionDelay: '200ms' }}>
            <div className="absolute top-0 right-0 h-24 w-24 rounded-full opacity-10" style={{ backgroundColor: accent }} />
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#708376] relative z-10">{t("Spletni projekt", "Web project")}</p>
            <p className="mt-3 text-lg font-semibold relative z-10">{project.domain}</p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#416b59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#304f42] transition-colors relative z-10"
            >
              {t("Obišči spletno stran ↗", "Visit website ↗")}
            </a>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="border-y border-[#dce4d9] bg-[#e7eee6] px-5 py-20 sm:px-8 relative overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s',
        }}
      >
        <div className="pointer-events-none absolute -right-32 top-1/2 h-64 w-64 rounded-full blur-3xl" style={{ backgroundColor: accent + '30', opacity: 0.4 }} aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div style={{ transitionDelay: '0ms' }}>
            <p className="text-sm font-semibold uppercase tracking-[.19em]" style={{ color: accent }}>{t("Izbrano delo", "Selected work")}</p>
            <h2 className="mt-5 max-w-md text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">{project.eyebrow}</h2>
          </div>
          <div style={{ transitionDelay: '100ms' }}>
            <p className="text-lg leading-9 text-[#425b4e]">{project.overview}</p>
            <p className="mt-7 text-sm leading-7 text-[#5c7365]">{t("Pri prikazu uporabljamo samo preverljive informacije. Pristne posnetke spletne strani dodamo po pregledu izvirnega javnega projekta; izmišljenih zaslonskih prikazov ne uporabljamo.", "We present verifiable information. Authentic screenshots are added after reviewing the live project; we do not use fabricated screenshots.")}</p>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section
        ref={(el) => { sectionRefs.current[2] = el; }}
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 relative"
        style={{
          opacity: isVisible ? 1 : 1,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s ease-out 0.4s, transform 0.6s ease-out 0.4s',
        }}
      >
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[.19em]" style={{ color: accent }}>{t("Tehnološki sklad", "Technology stack")}</p>
          <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-[-0.05em]">{t("Sestavljeno z namenom in natančnostjo", "Built with purpose and precision")}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Next.js 16', icon: '⚛️', desc: 'App Router, Server Components' },
            { name: 'React 19', icon: '⚛️', desc: 'Concurrent features, Suspense' },
            { name: 'TypeScript', icon: '📘', desc: 'Type-safe development' },
            { name: 'Tailwind CSS', icon: '🎨', desc: 'Utility-first styling' },
            { name: 'Vercel', icon: '▲', desc: 'Edge deployment' },
            { name: 'GitHub Actions', icon: '⚙️', desc: 'CI/CD pipeline' },
          ].map((tech, i) => (
            <div
              key={tech.name}
              className="group relative p-6 rounded-2xl border border-[#dce4d9] bg-white transition-all duration-300 hover:border hover:shadow-lg"
              style={{ borderColor: accent + '80', transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-3">{tech.icon}</div>
              <h3 className="font-semibold text-[#293b34] mb-1">{tech.name}</h3>
              <p className="text-sm text-[#53675d]">{tech.desc}</p>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg transition-colors duration-300" style={{ backgroundColor: accent }} />
            </div>
          ))}
        </div>
      </section>

      {/* Related Projects */}
      <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-8">
        <div>
          <p className="text-sm font-medium text-[#648072]">{t("Nadaljuj raziskovanje", "Explore further")}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">{t("Oglej si tudi druge projekte.", "Discover our other projects.")}</h2>
        </div>
        <Link href={portfolioHref} className="rounded-full border border-[#416b59] px-7 py-3 font-semibold text-[#416b59] transition-colors hover:bg-[#416b59] hover:text-white">
          {t("Vse reference ↗", "All projects ↗")}
        </Link>
      </section>
    </main>
  );
}