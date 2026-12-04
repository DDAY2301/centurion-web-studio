import Link from 'next/link';
import BlackFridayBanner from '@/components/BlackFridayBanner';
import ProjectCard from '@/components/ProjectCard';
import { portfolioProjects, localizePortfolioProject } from '@/lib/portfolio-projects';
import { englishPath } from '@/lib/locales';

const capabilities = [
  {
    number: '01',
    title: 'Zasnova',
    description: 'Najprej razjasnimo sporočilo, občinstvo in pot, ki obiskovalca pripelje do vas.',
  },
  {
    number: '02',
    title: 'Oblikovanje',
    description: 'Vizualna identiteta, tipografija in struktura, ki odražajo vaše podjetje.',
  },
  {
    number: '03',
    title: 'Razvoj',
    description: 'Hitre, odzivne spletne strani z urejeno tehnično osnovo in prostorom za rast.',
  },
];

const englishCapabilities = [
  { number: '01', title: 'Strategy', description: 'We clarify your message, audience and the journey that brings visitors to you.' },
  { number: '02', title: 'Design', description: 'Visual identity, typography and structure that reflect your business.' },
  { number: '03', title: 'Development', description: 'Fast, responsive websites with a solid technical foundation and room to grow.' },
];


export default function HomeClient({ english = false }: { english?: boolean }) {
  const t = (sl: string, en: string) => english ? en : sl;
  const href = (path: string) => english ? englishPath(path) : path;

  return (
    <main id="main" lang={english ? "en" : "sl"}>
      <BlackFridayBanner english={english} />

      {/* Hero Section with Decorative Accents */}
      <section
        className="relative overflow-hidden bg-[#f6f3ec] text-[#20362d]"
      >
        <div
          className="pointer-events-none absolute -right-32 top-0 hidden h-80 w-80 rounded-full blur-3xl sm:block"
          style={{ backgroundColor: '#a65b4730', opacity: 0.6 }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 hidden h-80 w-80 rounded-full blur-3xl sm:block"
          style={{ backgroundColor: '#20362d20', opacity: 0.4 }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9ded4] py-3 sm:gap-3 sm:py-5 text-[11px] font-semibold uppercase tracking-[.18em] text-[#57685d]">
            <span>{t("Lumeli / Digitalni studio", "Lumeli / Digital studio")}</span>
            <span className="hidden sm:inline">{t("Oblikovanje & razvoj spletnih strani", "Website design & development")}</span>
            <span>{t("Slovenija · 2026", "Slovenia · 2026")}</span>
          </div>

          <div className="grid items-center gap-5 py-7 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)] lg:gap-14 lg:py-16">
            <div>
              <p className="mb-4 sm:mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.21em] text-[#a65b47]">
                <span className="h-px w-9 bg-[#a65b47]" aria-hidden="true" />
                {t("Za podjetja, ki razmišljajo naprej", "For forward-thinking businesses")}
              </p>

              <h1 className="max-w-[15ch] text-[2.4rem] sm:text-[clamp(2.75rem,5.8vw,5.75rem)] font-semibold leading-[1.02] tracking-[-.065em]">
                {t("Spletne strani, ki pustijo ", "Websites that make an ")}<span className="font-serif font-normal italic tracking-[-.07em] text-[#b46b56]">{t("vtis.", "impression.")}</span>
              </h1>

              <p className="mt-4 sm:mt-6 max-w-[37rem] text-base leading-7 text-[#566a5d] sm:text-lg sm:leading-9">
                {t("Oblikujemo in razvijamo spletne strani, ki vaše podjetje predstavijo jasno,\n                samozavestno in profesionalno. Brez generičnih predlog. S premislekom o vsaki podrobnosti.", "We design and develop websites that present your business clearly, confidently and professionally. No generic templates. Every detail considered.")}
              </p>

              <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
                <Link
                  href={href("/portfolio")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-6 rounded-lg bg-[#20362d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#365245]"
                >
                  {t("Oglejte si naše delo", "Explore our work")} <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href={href("/ponudba")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-6 rounded-lg border border-[#9eaa9f] px-6 py-3 text-sm font-semibold text-[#20362d] transition-colors hover:border-[#20362d] hover:bg-white/70"
                >
                  {t("Pridobite ponudbo", "Request a quote")} <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <p className="mt-5 sm:mt-8 border-l-2 border-[#b46b56] pl-5 text-sm leading-7 text-[#65746a]">
                {t("Lumeli je digitalni studio pod okriljem Centurion d.o.o.", "Lumeli is a digital studio operated by Centurion d.o.o.")}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[500px] pb-4 pl-2 sm:pb-5 sm:pl-5 lg:pb-7">
              <div className="relative flex min-h-0 flex-col justify-between gap-3 overflow-hidden sm:gap-6 rounded-2xl border border-[#365245] bg-[#20362d] p-4 text-[#f4f2e9] shadow-[0_20px_50px_rgba(32,54,45,.13)] sm:min-h-[380px] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#668074]/45 pb-2 sm:pb-4 text-[10px] font-semibold uppercase tracking-[.2em]">
                  <span>Digital first</span>
                  <span>Studio / Lumeli</span>
                </div>
                <div className="relative">
                  <p className="font-serif text-[3.5rem] sm:text-[clamp(6rem,10vw,9rem)] italic leading-none tracking-[-.12em] text-[#cbd8ca]" aria-hidden="true">L.</p>
                  <p className="relative -mt-1 max-w-[15rem] text-2xl sm:text-3xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-4xl">
                    {t("Manj hrupa.", "Less noise.")}<br />{t("Več značaja.", "More character.")}
                  </p>
                </div>
                <div className="flex flex-wrap justify-between gap-3 border-t border-[#668074]/45 pt-2 sm:pt-5 text-[11px] uppercase tracking-[.16em] text-[#c8d7cb]">
                  <span>{t("Strategija", "Strategy")}</span>
                  <span>{t("Oblikovanje", "Design")}</span>
                  <span>{t("Razvoj", "Development")}</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 flex w-[82%] items-center justify-between gap-3 rounded-lg bg-[#c58f78] px-3 py-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#20362d] sm:w-[70%] sm:px-6 sm:py-4">
                <span>{t("Digitalno, vendar osebno", "Digital, yet personal")}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2 border-t border-[#d9ded4] py-4 sm:gap-5 sm:py-8 text-sm text-[#596d60] sm:grid-cols-3">
            <p><strong className="mr-3 font-semibold text-[#20362d]">01 /</strong> {t("Spletne strani po meri", "Bespoke websites")}</p>
            <p><strong className="mr-3 font-semibold text-[#20362d]">02 /</strong> {t("Jasna uporabniška izkušnja", "Clear user experience")}</p>
            <p><strong className="mr-3 font-semibold text-[#20362d]">03 /</strong> {t("Razvoj in dolgoročna podpora", "Development and long-term support")}</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        className="bg-[#fffefa] px-4 py-10 text-[#20362d] sm:px-10 sm:py-32 relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -right-32 top-1/2 hidden h-64 w-64 rounded-full blur-3xl sm:block"
          style={{ backgroundColor: '#a65b4720', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-6 grid gap-4 border-b border-[#d9ded4] pb-5 sm:mb-14 sm:gap-7 sm:pb-10 lg:grid-cols-[.55fr_1fr]">
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a65b47]">{t("01 — Izbrani projekti", "01 — Selected projects")}</p>
            <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-8">
              <h2 className="max-w-[14ch] text-[2rem] sm:text-[clamp(2.7rem,5vw,5.2rem)] font-semibold leading-[1.02] tracking-[-.065em]">
                {t("Naše delo pove več kot obljube.", "Our work speaks for itself.")}
              </h2>
              <Link href={href("/portfolio")} className="shrink-0 border-b border-[#20362d] pb-1 text-sm font-semibold hover:text-[#a65b47]">
                {t("Vse reference ↗", "All projects ↗")}
              </Link>
            </div>
          </div>

          <div className="grid gap-x-3 gap-y-5 min-[380px]:grid-cols-2 sm:grid-cols-1 sm:gap-x-7 sm:gap-y-14 md:grid-cols-2">
            {portfolioProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={localizePortfolioProject(project, english)} number={index + 1} english={english} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        className="bg-[#e8e9df] px-4 py-10 text-[#20362d] sm:px-10 sm:py-32 relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -left-32 top-1/2 hidden h-64 w-64 rounded-full blur-3xl sm:block"
          style={{ backgroundColor: '#20362d20', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-[1440px] gap-6 sm:gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a65b47]">{t("02 — Kako delamo", "02 — How we work")}</p>
            <h2 className="mt-4 sm:mt-7 max-w-[13ch] text-[2rem] sm:text-[clamp(2.8rem,5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-.065em]">
              {t("Dobro spletno mesto se začne s pravo idejo.", "A great website starts with the right idea.")}
            </h2>
            <p className="mt-4 sm:mt-7 max-w-md text-base leading-8 text-[#566a5d]">
              {t("Ne prodajamo samo spletnih strani. Pomagamo oblikovati digitalno predstavitev, ki ima razlog, smer in značaj.", "We do more than build websites. We shape a digital presence with purpose, direction and character.")}
            </p>
            <Link href={href("/storitve")} className="mt-5 sm:mt-10 inline-flex border-b border-[#20362d] pb-2 text-sm font-semibold">
              {t("Raziščite storitve ↗", "Explore our services ↗")}
            </Link>
          </div>

          <div className="border-t border-[#c2cdc0]">
            {(english ? englishCapabilities : capabilities).map((item) => (
              <div key={item.number} className="grid gap-2 border-b border-[#c2cdc0] py-4 sm:gap-4 sm:py-9 sm:grid-cols-[4rem_1fr] sm:gap-8">
                <span className="pt-1 text-xs font-bold tracking-[.18em] text-[#a65b47]">{item.number}</span>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-.05em]">{item.title}</h3>
                  <p className="mt-2 sm:mt-3 max-w-lg text-sm leading-7 text-[#566a5d]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="bg-[#20362d] px-4 py-10 text-[#f6f3ec] sm:px-10 sm:py-32 relative overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -right-32 top-1/2 hidden h-64 w-64 rounded-full blur-3xl sm:block"
          style={{ backgroundColor: '#c58f7830', opacity: 0.4 }}
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-[1440px] items-end gap-5 sm:gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#c58f78]">{t("03 — Naslednji korak", "03 — Next step")}</p>
            <h2 className="mt-4 sm:mt-7 max-w-[17ch] text-[2rem] sm:text-[clamp(2.8rem,5.6vw,6rem)] font-semibold leading-[1.02] tracking-[-.065em]">
              {t("Imate projekt v mislih? Začnimo pri dobri osnovi.", "Have a project in mind? Let's start with a solid foundation.")}
            </h2>
          </div>
          <Link href={href("/kontakt")} className="inline-flex items-center justify-between gap-10 bg-[#c58f78] px-8 py-5 text-sm font-semibold text-[#20362d] transition-colors hover:bg-[#ddaa94]">
            {t("Kako začeti", "Get started")} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}