'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { localePath, englishLabels } from '@/lib/locales';

const PARTNERSHIP_TYPES = [
  {
    id: 'referral',
    label: { sl: 'Referalni partner', en: 'Referral partner' },
    desc: { sl: 'Priporočite nas svojim strankam in prejemajte provizijo', en: 'Refer clients to us and earn commission' },
    benefits: [
      { sl: '15 % provizije od vrednosti pogodbe', en: '15% commission on contract value' },
      { sl: 'Namenski partner dashboard', en: 'Dedicated partner dashboard' },
      { sl: 'Hitro odločanje o sodelovanju', en: 'Fast collaboration decisions' },
    ],
    cta: { sl: 'Postanite referalni partner', en: 'Become referral partner' },
  },
  {
    id: 'technology',
    label: { sl: 'Tehnološki partner', en: 'Technology partner' },
    desc: { sl: 'Sodelujte pri kompleksnih integracijah in posebnih zahtevah', en: 'Collaborate on complex integrations and special requirements' },
    benefits: [
      { sl: 'Sodelovanje pri API integracijah', en: 'API integration collaboration' },
      { sl: 'Skupni razvoj poslovnih primerov', en: 'Joint business case development' },
      { sl: 'Tehnična podpora in izmenjava znanja', en: 'Technical support & knowledge sharing' },
    ],
    cta: { sl: 'Postanite tehniški partner', en: 'Become technology partner' },
  },
  {
    id: 'agency',
    label: { sl: 'Agencijski partner', en: 'Agency partner' },
    desc: { sl: 'Beloznačkovna rešitev za vaše stranke pod vašim brandom', en: 'White-label solution for your clients under your brand' },
    benefits: [
      { sl: 'Beloznačkovna dostava', en: 'White-label delivery' },
      { sl: 'Posebni pogoji za agencije', en: 'Special agency terms' },
      { sl: 'Prioritetna podpora', en: 'Priority support' },
    ],
    cta: { sl: 'Postanite agencijski partner', en: 'Become agency partner' },
  },
];

export default function PartnershipPage() {
  const pathname = usePathname();
  const { english } = localePath(pathname);

  return (
    <section className="py-20 bg-[#fbfaf6]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <header className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold text-[#b46b56] bg-[#fdf8f7] mb-6">
            {english ? 'Partnership Program' : 'Partnerjski program'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#20362d] tracking-tight mb-6">
            {english ? 'Grow together with Lumeli' : 'Rastemo skupaj z Lumeli'}
          </h2>
          <p className="text-lg text-[#53675d] max-w-2xl mx-auto">
            {english ? 'We build long-term partnerships with agencies, consultants and technology providers who share our commitment to quality and thoughtful digital products.' : 'Gradimo dolgoročne partnerstva z agencijami, svetovalci in tehnološkimi ponudniki, ki delijo naš komitment k kakovosti in premisleknim digitalnim izdelkom.'}
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {PARTNERSHIP_TYPES.map(type => (
            <article
              key={type.id}
              className="bg-white rounded-2xl border border-[#e0e6e0] p-8 hover:border-[#b46b56] hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-[#fdf8f7] flex items-center justify-center text-2xl mb-6">
                {type.id === 'referral' && '🤝'}
                {type.id === 'technology' && '⚙️'}
                {type.id === 'agency' && '🏢'}
              </div>
              <h3 className="text-xl font-semibold text-[#20362d] mb-3">
                {english ? type.label.en : type.label.sl}
              </h3>
              <p className="text-[#53675d] mb-6">{english ? type.desc.en : type.desc.sl}</p>
              <ul className="space-y-3 mb-8">
                {type.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#b46b56] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#42564b]">{english ? benefit.en : benefit.sl}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 w-full justify-center rounded-lg border-2 border-[#b46b56] text-[#b46b56] font-semibold py-3 hover:bg-[#fdf8f7] transition-colors"
              >
                {english ? type.cta.en : type.cta.sl} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>

        {/* Process */}
        <div className="mt-20">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#20362d] text-center mb-12">
            {english ? 'How partnership works' : 'Kako partnerstvo deluje'}
          </h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: 1, icon: '📞', title: { sl: 'Pogovor', en: 'Conversation' }, desc: { sl: 'Pogovorimo se o vaših ciljih in kako lahko sodelujemo', en: 'Discuss your goals and how we can collaborate' } },
              { step: 2, icon: '🤝', title: { sl: 'Sporazum', en: 'Agreement' }, desc: { sl: 'Pripravimo enostaven partnerski sporazum', en: 'Prepare a simple partnership agreement' } },
              { step: 3, icon: '🚀', title: { sl: 'Sodelovanje', en: 'Collaboration' }, desc: { sl: 'Začnimo sodelovati na projektih in med seboj delimo uspehe', en: 'Start collaborating on projects and share successes' } },
            ].map(item => (
              <div key={item.step} className="text-center p-6 bg-white rounded-2xl border border-[#e0e6e0]">
                <div className="w-16 h-16 rounded-full bg-[#fdf8f7] flex items-center justify-center text-3xl mx-auto mb-4">{item.icon}</div>
                <div className="text-2xl font-semibold text-[#b46b56] mb-2">{item.step}</div>
                <h4 className="font-semibold text-[#20362d] mb-2">{english ? item.title.en : item.title.sl}</h4>
                <p className="text-[#53675d]">{english ? item.desc.en : item.desc.sl}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center p-10 bg-[#20362d] rounded-2xl">
          <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            {english ? 'Ready to partner with us?' : 'Pripravljeni za partnerstvo?'}
          </h3>
          <p className="text-[#a8b8ae] mb-8 max-w-xl mx-auto">
            {english ? 'Let\'s discuss how we can create value together. No pressure, just a good conversation.' : 'Pogovorimo se, kako lahko skupaj ustvarjamo vrednost. Brez pritiska, le dober pogovor.'}
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-[#b46b56] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#a65b47] transition-colors"
          >
            {english ? 'Start partnership conversation' : 'Začnite partnerjski pogovor'} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}