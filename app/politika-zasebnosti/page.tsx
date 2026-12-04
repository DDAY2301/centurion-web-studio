import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { COMPANY_INFO } from '@/lib/company-info';

export const metadata: Metadata = {
  title: 'Zasebnost | Lumeli',
  description: 'Politika zasebnosti Lumeli - Centurion Web Studio. Informacije o zbiranju, obdelavi in vaših pravicah.',
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Zasebnost"
        title="Vaša zasebnost je pomembna"
        description="Izvedite, kako Lumeli zbira, uporablja in zaščitiva vaše osebne podatke. Vaše pravice in naši zaveznosti."
      />
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-10 text-base leading-8 text-[#425b4e]">
          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Upravljavec podatkov</h2>
            <p className="mt-4">Upravljavec je {COMPANY_INFO.legalName}, {COMPANY_INFO.address.street}, {COMPANY_INFO.address.postalCode} {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}, matična številka {COMPANY_INFO.registration.registrationNumber}, ID za DDV: {COMPANY_INFO.registration.vatId}. Lumeli je blagovna znamka {COMPANY_INFO.legalName}. Kontakt: {COMPANY_INFO.contact.emails.join(', ')}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Obrazec za povpraševanje</h2>
            <p className="mt-4">Pred omogočanjem obrazca bomo jasno predstavili namen obdelave, pravno podlago, rok hrambe, prejemnike in način uveljavljanja pravic. Trenutno je oddaja spletnih povpraševanj onemogočena.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">E-poštna povpraševanja in pravice</h2>
            <p className="mt-4">Če nam pišete po e-pošti, obdelujemo podatke, ki nam jih posredujete, za odgovor na povpraševanje in komunikacijo o morebitnem sodelovanju. Pravna podlaga je glede na okoliščine izvedba ukrepov pred sklenitvijo pogodbe na vašo zahtevo ali zakoniti interes za poslovno komunikacijo. Imate pravico do dostopa, popravka, izbrisa, omejitve, prenosljivosti in pritožbe, kadar je posamezna pravica uporabljiva. Pravico imate tudi do pritožbe pri <a className="underline" href="https://www.ip-rs.si/">Informacijskem pooblaščencu RS</a>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Tehnične storitve</h2>
            <p className="mt-4">Podrobnosti o gostovanju, analitiki in piškotkih bodo navedene v popolni politici zasebnosti ob objavi. Trenutno v razvoju.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Pred javno objavo</h2>
            <p className="mt-4">Ta stran je delovna različica in ne nadomešča dokončnega pravnega obvestila o obdelavi osebnih podatkov.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Avtomatizirana odločanje in profiliranje</h2>
            <p className="mt-4">Ne uporabljamo avtomatiziranega odločanja ali profiliranja, ki bi bistveno vplivalo na vaše pravice. Vsa obdelava podatkov je namenjena in ročna.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Mednarodni prenos podatkov</h2>
            <p className="mt-4">Podatki lahko prenašamo v države zunaj Evropskega gospodarskega prostora. Zagotovimo ustrezne varnostne ukrepe za takšne prenose.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#293b34]">Vaše pravice</h2>
            <p className="mt-4">Svoje pravice lahko uveljavite s stikom na <a href={`mailto:${COMPANY_INFO.contact.primaryEmail}`} className="text-accent-primary hover:underline">{COMPANY_INFO.contact.primaryEmail}</a> ali <a href={`mailto:${COMPANY_INFO.contact.emails[1]}`} className="text-accent-primary hover:underline">{COMPANY_INFO.contact.emails[1]}</a>. Pravico imate tudi do pritožbe pri Informacijskem pooblaščencu RS (https://www.ip-rs.si/).</p>
          </section>

          <Link href="/o-nas-kontakt" className="inline-flex rounded-full bg-[#416b59] px-7 py-3 text-sm font-semibold text-white hover:bg-[#304f42]">Nazaj na kontakt ↗</Link>
        </div>
      </section>
    </main>
  );
}