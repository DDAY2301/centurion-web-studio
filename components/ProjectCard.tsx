import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import type { PortfolioProject } from '@/lib/portfolio-projects';

const tones = {
  sage: {
    surface: 'bg-[#dbe4d4] text-[#20362d]',
    line: 'border-[#aebca9]',
    secondary: 'text-[#435e4f]',
  },
  ink: {
    surface: 'bg-[#202c2a] text-[#f5f2e9]',
    line: 'border-[#70817a]',
    secondary: 'text-[#c6d4ca]',
  },
  rose: {
    surface: 'bg-[#ebd5ca] text-[#3d2928]',
    line: 'border-[#d2ac9f]',
    secondary: 'text-[#795d58]',
  },
  lavender: {
    surface: 'bg-[#e4e1eb] text-[#302d42]',
    line: 'border-[#c0bcca]',
    secondary: 'text-[#625d77]',
  },
};

export default function ProjectCard({ project, number, english = false, compact = false }: { project: PortfolioProject; number: number; english?: boolean; compact?: boolean }) {
  const route = '/portfolio/' + project.slug;
  const href = english ? englishPath(route) : route;
  const tone = tones[project.accent];

  return (
    <article className="group">
      <Link href={href} aria-label={(english ? 'Read more about ' : 'Preberite več o projektu ') + project.name} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20362d]">
        <div className={'relative flex flex-col justify-between overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 sm:min-h-[380px] sm:p-10 ' + (compact ? 'min-h-0 p-4 ' : 'min-h-[310px] p-7 ') + tone.surface}>
          <div className={'flex items-center justify-between border-b font-semibold uppercase sm:gap-4 sm:pb-5 sm:text-[11px] sm:tracking-[.18em] ' + (compact ? 'gap-2 pb-2 text-[10px] tracking-wide ' : 'gap-4 pb-5 text-[11px] tracking-[.18em] ') + tone.line}>
            <span>{project.category}</span>
            <span>{String(number).padStart(2, '0')} / 04</span>
          </div>
          <div className={compact ? "relative z-10 py-4 sm:py-10" : "relative z-10 py-10"}>
            <p className={(compact ? 'mb-2 text-xs sm:mb-5 sm:text-sm ' : 'mb-5 text-sm ') + 'font-medium ' + tone.secondary}>{project.eyebrow}</p>
            <h3 className={(compact ? "text-2xl sm:text-6xl " : "text-4xl sm:text-6xl ") + "max-w-[14ch] font-semibold leading-[1.06] tracking-[-.055em] [overflow-wrap:anywhere]"}>
              {project.name}
            </h3>
          </div>
          <div className={'flex items-center justify-between border-t font-medium sm:gap-4 sm:pt-5 sm:text-sm ' + (compact ? 'gap-2 pt-2 text-xs ' : 'gap-4 pt-5 text-sm ') + tone.line}>
            <span className="min-w-0 [overflow-wrap:anywhere]">{project.domain}</span>
            <span className="text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
          </div>
        </div>
      </Link>
      <div className={(compact ? "flex flex-col gap-2 py-3 sm:flex-row sm:flex-wrap sm:gap-6 sm:py-6 " : "flex flex-wrap gap-6 py-6 ") + "items-start justify-between border-b border-[#d9ded4]"}>
        <p className={(compact ? "text-xs leading-5 sm:text-sm sm:leading-7 " : "text-sm leading-7 ") + "max-w-md flex-1 text-[#566a5d]"}>{project.introduction}</p>
        <div className={(compact ? "flex flex-wrap gap-x-3 gap-y-1 text-xs sm:flex-col sm:gap-3 sm:text-sm " : "flex flex-col gap-3 text-sm ") + "font-semibold text-[#20362d]"}>
          <Link href={href} className="underline-offset-4 hover:underline">{english ? 'Case study' : 'Predstavitev'} ↗</Link>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{english ? 'Website' : 'Spletna stran'} ↗</a>
        </div>
      </div>
    </article>
  );
}
