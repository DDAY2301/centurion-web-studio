import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageIntro from '@/components/PageIntro';
import HomeClient from '@/app/HomeClient';
import StoritveClient from '@/app/storitve/StoritveClient';
import PaketiClient from '@/app/paketi/PaketiClient';
import PortfolioClient from '@/app/portfolio/PortfolioClient';
import AboutClient from '@/app/o-nas/AboutClient';
import KontaktClient from '@/app/kontakt/KontaktClient';
import KonfiguratorClient from '@/app/konfigurator/KonfiguratorClient';
import PartnerjiClient from '@/app/partnerji/PartnerjiClient';
import { englishPages } from '@/lib/english-content';
import CaseStudyPage from '@/components/CaseStudyPage';
import { getPortfolioProject, localizePortfolioProject } from '@/lib/portfolio-projects';
import QuotePageContent from '@/components/QuotePageContent';
import CouponPageContent from '@/components/CouponPageContent';

export const revalidate = 300;
export const dynamicParams = false;
type Props = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return Object.keys(englishPages).map(key => ({ slug: key ? key.split('/') : [] }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug?.join('/') || '';
  const page = englishPages[key];
  if (!page) return {};
  const path = key ? '/' + key : '/';
  return { title: page.title, description: page.description, alternates: { canonical: '/en' + (key ? path : ''), languages: { sl: path, en: '/en' + (key ? path : '') } } };
}
export default async function EnglishPage({ params }: Props) {
  const key = (await params).slug?.join('/') || '';
  const page = englishPages[key];
  if (!page) notFound();
  if (key === '') return <HomeClient english />;
  if (key === 'storitve') return <StoritveClient english />;
  if (key === 'paketi') return <PaketiClient english />;
  if (key === 'portfolio') return <PortfolioClient english />;
  if (key === 'o-nas') return <AboutClient english />;
  if (key === 'kontakt') return <KontaktClient english />;
  if (key === 'ponudba') return <QuotePageContent english />;
  if (key === 'kuponi') return <CouponPageContent english />;
  if (key.startsWith('portfolio/')) {
    const project = getPortfolioProject(key.slice('portfolio/'.length));
    if (!project) notFound();
    return <CaseStudyPage project={localizePortfolioProject(project, true)} english />;
  }
  if (key === 'konfigurator') return <KonfiguratorClient />;
  if (key === 'partnerji') return <PartnerjiClient />;
  return (
    <main id="main" lang="en" className="text-[#20362d]">
      <PageIntro eyebrow={page.eyebrow} title={page.heading} description={page.description} />
      <section className="bg-white px-5 py-16 sm:px-8"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        {page.cards.map((card, i) => <article key={card.title} className="rounded-2xl border border-[#dce4d9] bg-[#fffefa] p-7 sm:p-9">
          <p aria-hidden="true" className="text-xs font-bold tracking-[.2em] text-[#a65b47]">{String(i + 1).padStart(2, '0')}</p>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight">{card.title}</h2>
          <p className="mt-4 text-base leading-8 text-[#53675d]">{card.text}</p>
          {card.items && <ul className="mt-5 space-y-3 text-sm text-[#425b4e]">{card.items.map(item => <li key={item}>✓ {item}</li>)}</ul>}
          {card.link && (card.link.startsWith('mailto:') ? <a href={card.link} className="mt-6 inline-flex break-all font-semibold text-[#416b59] underline underline-offset-4">{card.linkLabel}</a> : card.link.startsWith('https://') ? <a href={card.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex font-semibold text-[#416b59] underline">{card.linkLabel} ↗</a> : <Link href={card.link} className="mt-6 inline-flex font-semibold text-[#416b59] underline">{card.linkLabel} ↗</Link>)}
        </article>)}
      </div></section>
      {page.action && <section className="bg-[#e7eee6] px-5 py-12 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><p className="text-2xl font-semibold tracking-tight">Lumeli · Digital studio</p><Link href={page.action.href} className="rounded-lg bg-[#20362d] px-7 py-4 text-sm font-semibold text-white hover:bg-[#365245]">{page.action.label} ↗</Link></div></section>}
    </main>
  );
}
