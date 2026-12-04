import Link from 'next/link';
import { englishPath } from '@/lib/locales';
import CouponCard from '@/components/CouponCard';
import PageIntro from '@/components/PageIntro';
import { CAMPAIGN, COUPON_VARIANTS, isCampaignActive } from '@/lib/campaign';

export default function CouponPageContent({ english = false }: { english?: boolean }) {
  const t = (sl: string, en: string) => english ? en : sl;
  const href = (path: string) => english ? englishPath(path) : path;
  const active = isCampaignActive();

  return (
    <main id="main" lang={english ? "en" : "sl"}>
      <PageIntro
        eyebrow="Lumeli · Black Friday"
        title={t("30 % popusta. Štiri možnosti.", "30% off. Four possibilities.")}
        description={t("Izberite kupon za svoj projekt in navedite kodo BLACKFRIDAY30 pri pripravi ponudbe. Popust se obračuna na dogovorjeno ceno storitev.", "Choose a coupon for your project and mention BLACKFRIDAY30 when requesting a quote. The discount applies to the agreed service price.")}
      />
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-9 max-w-3xl text-sm leading-7 text-[#53675d]">
            {active ? t(`Kuponi veljajo do ${CAMPAIGN.endLabel} po slovenskem času.`, 'Coupons are valid until 7 December 2026, 23:59 CET.') : t('Kampanja Black Friday 2026 se je zaključila. Kuponi so na voljo za ogled, niso pa več veljavni.', 'The Black Friday 2026 campaign has ended. Coupons remain available for viewing but are no longer valid.')}
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {COUPON_VARIANTS.map(variant => <CouponCard key={variant.id} variant={variant} active={active} english={english} />)}
          </div>
          {english && <a href="/coupons/lumeli-black-friday-2026-en.zip" download className="mt-6 inline-flex font-semibold text-[#416b59] underline">Download all English coupons (ZIP) ↧</a>}
          <div className="mt-12 rounded-[1.75rem] border border-[#cbd9cb] bg-[#e9f0e8] p-8">
            <h2 className="text-2xl font-semibold tracking-[-.03em]">{t("Kako uporabite kupon?", "How to use your coupon")}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#53675d]">{t('Izberite ustrezni kupon, shranite ga in pri povpraševanju navedite kodo', 'Select a coupon, save it and mention the code')} <strong>{CAMPAIGN.code}</strong>. {t('Popust se obračuna pri pripravi individualne ponudbe v skladu s pogoji kampanje.', 'The discount applies to your individual quotation in accordance with the campaign terms.')}</p>
            <p className="mt-3 max-w-3xl text-xs leading-6 text-[#53675d]">{t(CAMPAIGN.terms, '30% off the agreed price of our services. External provider costs are excluded unless agreed otherwise.')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={href("/paketi")} className="rounded-full bg-[#416b59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">{t("Oglej si pakete", "Explore packages")}</Link>
              <Link href={href("/kontakt")} className="rounded-full border border-[#416b59] px-6 py-3 text-sm font-semibold text-[#416b59] hover:bg-white">{t("Kontakt", "Contact")}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
