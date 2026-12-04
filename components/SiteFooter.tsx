'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { englishLabels, localePath } from '@/lib/locales';
import { siteNavigation } from '@/lib/site-navigation';
import { COMPANY_INFO } from '@/lib/company-info';

export default function SiteFooter() {
  const { english, href } = localePath(usePathname());
  const legalLinks = [
    { path: '/pravni-podatki', sl: 'Pravni podatki', en: 'Company details' },
    { path: COMPANY_INFO.legal.legalNotice, sl: 'Pravno obvestilo', en: 'Legal notice' },
    { path: COMPANY_INFO.legal.privacyPolicy, sl: 'Zasebnost', en: 'Privacy' },
    { path: COMPANY_INFO.legal.cookiePolicy, sl: 'Piškotki', en: 'Cookies' },
    { path: COMPANY_INFO.legal.termsOfService, sl: 'Pogoji uporabe', en: 'Terms of use' },
  ];
  return (
    <footer className="border-t border-[#cfdace] bg-[#e7ede4] text-[#293b34]">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-6 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.05fr_1.15fr_1.1fr] lg:py-16">
        <div>
          <Link href={href('/')} className="text-3xl font-semibold tracking-[-0.06em]">lumeli<span className="text-[#a65b47]">.</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[#53675d]">{english ? 'Beautiful websites. Smart digital solutions. Thoughtfully built.' : 'Lepe spletne strani. Pametne digitalne rešitve. Izdelane s premislekom.'}</p>
        </div>
        <nav aria-label={english ? 'Footer links' : 'Povezave v nogi strani'}>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[.16em] text-[#53675d]">{english ? 'Explore' : 'Raziščite'}</h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
            {siteNavigation.map((item, index) => (
              <li key={item.href}><Link href={href(item.href)} className="text-sm font-medium underline-offset-4 hover:underline">{english ? englishLabels[index] : item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-[#53675d]">{english ? 'Get in touch' : 'Stopimo v stik'}</h2>
          <ul className="mt-3 divide-y divide-[#c5d2c4]">
            {COMPANY_INFO.contact.emails.map(email => (
              <li key={email}>
                <a href={'mailto:' + email} className="flex min-h-[48px] items-center justify-between gap-3 py-3 text-sm font-medium text-[#293b34] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  <span className="min-w-0 [overflow-wrap:anywhere]">{email}</span>
                  <span aria-hidden="true" className="shrink-0 text-[#416b59]">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-[#cfdace] px-6 py-6 sm:px-8">
        <nav aria-label={english ? 'Legal links' : 'Pravne povezave'} className="flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium">
          {legalLinks.map(item => <Link key={item.path} href={href(item.path)} className="underline-offset-4 hover:underline">{english ? item.en : item.sl}</Link>)}
        </nav>
        <div className="mt-5 flex flex-wrap justify-between gap-3 text-xs leading-6 text-[#53675d]">
          <span>© {new Date().getFullYear()} Lumeli · {english ? 'Digital studio' : 'Digitalni studio'}</span>
          <span>{english ? 'A brand of' : 'Blagovna znamka družbe'} {COMPANY_INFO.legalName} · {english ? 'Reg. no.' : 'MŠ'} {COMPANY_INFO.registration.registrationNumber} · {english ? 'VAT ID' : 'ID za DDV'} {COMPANY_INFO.registration.vatId}</span>
        </div>
      </div>
    </footer>
  );
}
