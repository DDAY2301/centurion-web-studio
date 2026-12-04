import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import PageIntro from '@/components/PageIntro';
import { CAMPAIGN, isCampaignActive } from '@/lib/campaign';

const steps = [
  { index: '01', title: 'Pogovorimo se o ideji', description: 'Najprej razumemo, kaj želite doseči in komu je spletna stran namenjena.' },
  { index: '02', title: 'Uskladimo obseg', description: 'Dogovorimo se, katere strani, vsebine in funkcije projekt dejansko potrebuje.' },
  { index: '03', title: 'Pripravimo predlog', description: 'Predstavimo primeren način izvedbe, okvirne faze in ponudbo po dogovoru.' },
  { index: '04', title: 'Ustvarimo in preverimo', description: 'Razvoj spremljata pregled vsebine in tehnična kontrola pred objavo.' },
];

const englishSteps = [
  { index: '01', title: 'Discuss the idea', description: 'First, we understand what you want to achieve and who your website is for.' },
  { index: '02', title: 'Agree the scope', description: 'We agree on the pages, content and features your project actually needs.' },
  { index: '03', title: 'Prepare a proposal', description: 'We present the delivery approach, indicative phases and an agreed quotation.' },
  { index: '04', title: 'Build and verify', description: 'Development is supported by content review and technical checks before launch.' },
];

export default function QuotePageContent({ english = false }: { english?: boolean }) {
  const t = (sl: string, en: string) => english ? en : sl;
  const href = (path: string) => english ? englishPath(path) : path;
  const active = isCampaignActive();
  return (
    <main id="main" lang={english ? "en" : "sl"}>
      <PageIntro eyebrow={t("Kako sodelujemo", "How we work together")} title={t("Dober projekt se začne z dobrim pogovorom.", "A great project starts with a conversation.")} description={t("Brez zapletenega procesa in nejasnih obljub. Najprej spoznamo vaš projekt, nato skupaj določimo pravo rešitev.", "No complicated processes or vague promises. We get to know your project, then decide on the right solution together.")} />
      {active && <section className="bg-[#e7eee5] px-5 py-9 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-[#416b59]">Black Friday 2026</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">{t("−30 % na storitve in pakete Lumeli", "30% off Lumeli services and packages")}</h2><p className="mt-3 text-sm text-[#53675d]">{english ? `Until 7 December 2026, 23:59 CET. Code: ${CAMPAIGN.code}. The discount applies to your individual quotation.` : `Do ${CAMPAIGN.endLabel}. Koda: ${CAMPAIGN.code}. Popust se obračuna v individualni ponudbi.`}</p></div><Link href={href("/kuponi")} className="rounded-full bg-[#416b59] px-6 py-3 text-sm font-semibold text-white">{t("Prevzemi kupon ↗", "Get your coupon ↗")}</Link></div></section>}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {(english ? englishSteps : steps).map((step) => (
            <article key={step.index} className="rounded-[1.75rem] border border-[#dce4d9] p-9">
              <p className="text-xs font-bold tracking-[.2em] text-[#648172]">{step.index}</p>
              <h2 className="mt-8 text-2xl font-semibold tracking-[-.045em]">{step.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#53675d]">{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-20 sm:px-8">
        <div><h2 className="text-3xl font-semibold tracking-[-.05em]">{t("Si predstavljate nekaj podobnega?", "Have something similar in mind?")}</h2><p className="mt-4 max-w-xl leading-7 text-[#53675d]">{t("Oglejte si naše delo in preverite, katera smer vam je najbližje.", "Explore our work and see which direction fits your project.")}</p></div>
        <Link href={href("/portfolio")} className="rounded-full bg-[#416b59] px-8 py-4 text-sm font-semibold text-white hover:bg-[#304f42]">{t("Oglej si reference ↗", "View our projects ↗")}</Link>
      </section>
    </main>
  );
}
