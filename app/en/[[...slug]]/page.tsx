import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LegalPageFrame from '@/components/LegalPageFrame';
import CompanyDetailsContent from '@/components/CompanyDetailsContent';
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
  if (key === 'pravni-podatki') return <CompanyDetailsContent english />;
  return (
    <LegalPageFrame english eyebrow={page.eyebrow} title={page.heading} description={page.description}>
      {page.cards.map(card => (
        <section key={card.title}>
          <h2 className="text-2xl font-semibold text-[#293b34]">{card.title}</h2>
          <p className="mt-4">{card.text}</p>
          {card.items && <ul className="mt-4 list-disc space-y-2 pl-5">{card.items.map(item => <li key={item}>{item}</li>)}</ul>}
          {card.link && (card.link.startsWith('mailto:') || card.link.startsWith('https://')
            ? <a href={card.link} className="mt-4 inline-block text-[#416b59] underline underline-offset-4 [overflow-wrap:anywhere]">{card.linkLabel}</a>
            : <Link href={card.link} className="mt-4 inline-block text-[#416b59] underline underline-offset-4">{card.linkLabel} ↗</Link>)}
        </section>
      ))}
      {page.action && <Link href={page.action.href} className="inline-flex rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">{page.action.label} ↗</Link>}
    </LegalPageFrame>
  );
}
