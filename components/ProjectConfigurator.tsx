'use client';

import { useState } from 'react';
import { COMPANY_INFO } from '@/lib/company-info';
import { usePathname } from 'next/navigation';
import { localePath } from '@/lib/locales';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const STEPS = [
  { id: 'type', label: { sl: 'Tip projekta', en: 'Project type' }, icon: '🎯' },
  { id: 'scope', label: { sl: 'Obseg', en: 'Scope' }, icon: '📦' },
  { id: 'features', label: { sl: 'Funkcionalnosti', en: 'Features' }, icon: '⚙️' },
  { id: 'timeline', label: { sl: 'Časovni okvir', en: 'Timeline' }, icon: '📅' },
  { id: 'budget', label: { sl: 'Proračun', en: 'Budget' }, icon: '💰' },
  { id: 'contact', label: { sl: 'Kontakt', en: 'Contact' }, icon: '📧' },
];

const PROJECT_TYPES = [
  { id: 'new-website', label: { sl: 'Nova spletna stran', en: 'New website' }, desc: { sl: 'Popolnoma nova digitalna prisotnost', en: 'Completely new digital presence' }, basePrice: 3500 },
  { id: 'redesign', label: { sl: 'Prenova obstoječe', en: 'Redesign existing' }, desc: { sl: 'Modernizacija in izboljšava', en: 'Modernization and improvements' }, basePrice: 2800 },
  { id: 'landing-page', label: { sl: 'Landing page', en: 'Landing page' }, desc: { sl: 'Enostranska konverzijska stran', en: 'Single-page conversion focused' }, basePrice: 1500 },
  { id: 'web-app', label: { sl: 'Spletna aplikacija', en: 'Web application' }, desc: { sl: 'Interaktivna aplikacija z bazo podatkov', en: 'Interactive app with database' }, basePrice: 8000 },
];

const SCOPE_OPTIONS = [
  { id: 'starter', label: { sl: 'Starter', en: 'Starter' }, desc: { sl: 'Do 5 strani, osnovni SEO', en: 'Up to 5 pages, basic SEO' }, multiplier: 1.0 },
  { id: 'business', label: { sl: 'Business', en: 'Business' }, desc: { sl: 'Do 15 strani, napreden SEO, blog', en: 'Up to 15 pages, advanced SEO, blog' }, multiplier: 1.8 },
  { id: 'growth', label: { sl: 'Growth', en: 'Growth' }, desc: { sl: 'Neomejeno strani, integracije, dashboard', en: 'Unlimited pages, integrations, dashboard' }, multiplier: 3.0 },
];

const FEATURES = [
  { id: 'cms', label: { sl: 'CMS za urejanje vsebine', en: 'Content management (CMS)' }, price: 500 },
  { id: 'ecommerce', label: { sl: 'E-trgovina / Plačila', en: 'E-commerce / Payments' }, price: 1200 },
  { id: 'multilang', label: { sl: 'Večjezičnost (SL/EN)', en: 'Multi-language (SL/EN)' }, price: 800 },
  { id: 'blog', label: { sl: 'Blog / Novice', en: 'Blog / News' }, price: 400 },
  { id: 'forms', label: { sl: 'Napredni obrazci', en: 'Advanced forms' }, price: 300 },
  { id: 'analytics', label: { sl: 'Analytics in poročila', en: 'Analytics & Reporting' }, price: 600 },
  { id: 'seo-advanced', label: { sl: 'Napredni SEO paket', en: 'Advanced SEO package' }, price: 1000 },
  { id: 'maintenance', label: { sl: 'Letno vzdrževanje', en: 'Annual maintenance' }, price: 1200 },
];

const TIMELINE_OPTIONS = [
  { id: 'asap', label: { sl: 'Kot je mogoče hitreje', en: 'As soon as possible' }, multiplier: 1.3 },
  { id: 'standard', label: { sl: 'Standardni (6-8 tednov)', en: 'Standard (6-8 weeks)' }, multiplier: 1.0 },
  { id: 'relaxed', label: { sl: 'Pogumnejši (10-12 tednov)', en: 'Relaxed (10-12 weeks)' }, multiplier: 0.9 },
];

const BUDGET_RANGES = [
  { id: 'under-5k', label: { sl: 'Do 5.000 €', en: 'Under 5,000 €' } },
  { id: '5k-15k', label: { sl: '5.000 - 15.000 €', en: '5,000 - 15,000 €' } },
  { id: '15k-30k', label: { sl: '15.000 - 30.000 €', en: '15,000 - 30,000 €' } },
  { id: 'over-30k', label: { sl: 'Nad 30.000 €', en: 'Over 30,000 €' } },
  { id: 'discuss', label: { sl: 'Želim pogovoriti', en: 'Prefer to discuss' } },
];

interface ConfiguratorState {
  type: string | null;
  scope: string | null;
  features: string[];
  timeline: string | null;
  budget: string | null;
  contact: {
    name: string;
    email: string;
    company: string;
    message: string;
  };
}

interface SpecItem {
  label: string;
  value: string;
  price: number;
}

export default function ProjectConfigurator() {
  const pathname = usePathname();
  const { english } = localePath(pathname);
  const [step, setStep] = useState(0);
  const [state, setState] = useState<ConfiguratorState>({
    type: null,
    scope: null,
    features: [],
    timeline: null,
    budget: null,
    contact: { name: '', email: '', company: '', message: '' },
  });
  const [submitted, setSubmitted] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);
  const [downloading, setDownloading] = useState(false);

  const calculateEstimate = () => {
    if (!state.type || !state.scope) return null;
    const type = PROJECT_TYPES.find(t => t.id === state.type);
    const scope = SCOPE_OPTIONS.find(s => s.id === state.scope);
    const timeline = TIMELINE_OPTIONS.find(t => t.id === state.timeline);
    if (!type || !scope || !timeline) return null;

    let total = type.basePrice * scope.multiplier * timeline.multiplier;
    state.features.forEach(fId => {
      const feature = FEATURES.find(f => f.id === fId);
      if (feature) total += feature.price;
    });
    return Math.round(total);
  };

  const getSpecItems = (): SpecItem[] => {
    const items: SpecItem[] = [];
    const type = PROJECT_TYPES.find(t => t.id === state.type);
    const scope = SCOPE_OPTIONS.find(s => s.id === state.scope);
    const timeline = TIMELINE_OPTIONS.find(t => t.id === state.timeline);

    if (type) {
      items.push({ label: english ? 'Project type' : 'Tip projekta', value: english ? type.label.en : type.label.sl, price: type.basePrice });
    }
    if (scope) {
      items.push({ label: english ? 'Scope' : 'Obseg', value: english ? scope.label.en : scope.label.sl, price: 0 });
    }
    if (timeline) {
      items.push({ label: english ? 'Timeline' : 'Časovni okvir', value: english ? timeline.label.en : timeline.label.sl, price: 0 });
    }
    state.features.forEach(fId => {
      const feature = FEATURES.find(f => f.id === fId);
      if (feature) {
        items.push({ label: english ? 'Feature' : 'Funkcionalnost', value: english ? feature.label.en : feature.label.sl, price: feature.price });
      }
    });
    return items;
  };

  const generatePDF = () => {
    if (!estimate) return;
    setDownloading(true);

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let y = 20;

    // Colors
    const primaryColor: [number, number, number] = [0x20, 0x36, 0x2d];
    const accentColor: [number, number, number] = [0xb4, 0x6b, 0x56];
    const textColor: [number, number, number] = [0x53, 0x67, 0x5d];
    const lightBg: [number, number, number] = [0xfd, 0xf8, 0xf7];

    // Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('Lumeli', margin, 30);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(english ? 'Project Specification' : 'Specifikacija projekta', pageWidth - margin, 30, { align: 'right' });

    // Subtitle
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    y = 55;
    doc.text(english ? 'Non-binding estimate — for discussion purposes only' : 'Nezavezujoča ocena — namenjena pogovorom', margin, y);

    // Client info
    y += 15;
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.rect(margin, y, pageWidth - 2 * margin, 45, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(english ? 'Client Details' : 'Podatki stranke', margin + 5, y + 8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    doc.setFontSize(10);
    doc.text(`${english ? 'Name' : 'Ime'}: ${state.contact.name}`, margin + 5, y + 18);
    doc.text(`${english ? 'Email' : 'E-pošta'}: ${state.contact.email}`, margin + 5, y + 27);
    if (state.contact.company) {
      doc.text(`${english ? 'Company' : 'Podjetje'}: ${state.contact.company}`, margin + 5, y + 36);
    } else {
      doc.text(`${english ? 'Company' : 'Podjetje'}: ${english ? 'Not provided' : 'Ni podano'}`, margin + 5, y + 36);
    }

    // Specification table
    y += 55;
    const specItems = getSpecItems();

    const tableData = specItems.map((item, index) => [
      index + 1,
      item.label,
      item.value,
      `€${item.price.toLocaleString()}`,
    ]);

    autoTable(doc, {
      startY: y,
      head: [[english ? '#' : '#', english ? 'Category' : 'Kategorija', english ? 'Selection' : 'Izbira', english ? 'Price (€)' : 'Cena (€)']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold', fontSize: 10 },
      bodyStyles: { textColor: primaryColor, fontSize: 9 },
      alternateRowStyles: { fillColor: [0xf8, 0xf5, 0xef] },
      columnStyles: { 0: { cellWidth: 10 }, 3: { cellWidth: 30, halign: 'right' } },
      margin: { left: margin, right: margin },
    });

    // Total
    const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY;
    y = finalY + 10;
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.rect(margin, y, pageWidth - 2 * margin, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`${english ? 'Estimated Total' : 'Ocenjena skupna cena'}: €${estimate.toLocaleString()}`, pageWidth / 2, y + 13, { align: 'center' });

    // Disclaimer
    y += 30;
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'italic');
    const disclaimer = english
      ? 'This is a non-binding estimate generated by the Lumeli project configurator. Final pricing requires a detailed requirements analysis and formal quotation. Prices exclude third-party costs unless explicitly included. Valid for 30 days from generation.'
      : 'To je nezavezujoča ocena, ustvarjena s konfiguratorjem projektov Lumeli. Končna cena zahteva podrobno analizo zahtev in formalno ponudbo. Cene ne vključujejo stroškov tretjih ponudnikov, razen če je to izrecno navedeno. Veljavno 30 dni od generiranja.';
    const splitDisclaimer = doc.splitTextToSize(disclaimer, pageWidth - 2 * margin);
    doc.text(splitDisclaimer[0], margin, y);

    // Footer
    y += splitDisclaimer.length * 5 + 10;
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`${COMPANY_INFO.brandName} — ${english ? 'Digital studio' : 'Digitalni studio'} | ${COMPANY_INFO.contact.website} | ${COMPANY_INFO.contact.email}`, pageWidth / 2, y, { align: 'center' });
    doc.text(`Generated: ${new Date().toLocaleDateString('sl-SI')}`, pageWidth / 2, y + 5, { align: 'center' });

    // Save
    const fileName = `${english ? 'lumeli-project-spec' : 'lumeli-specifikacija-projekta'}-${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
    setDownloading(false);
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      if (step === 4) {
        setEstimate(calculateEstimate());
      }
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const createBrief = () => {
    const lang = english ? 'en' : 'sl';
    const label = (en: string, sl: string) => english ? en : sl;
    const type = PROJECT_TYPES.find(item => item.id === state.type)?.label[lang] ?? '—';
    const scope = SCOPE_OPTIONS.find(item => item.id === state.scope)?.label[lang] ?? '—';
    const timeline = TIMELINE_OPTIONS.find(item => item.id === state.timeline)?.label[lang] ?? '—';
    const budget = BUDGET_RANGES.find(item => item.id === state.budget)?.label[lang] ?? '—';
    const features = FEATURES.filter(item => state.features.includes(item.id)).map(item => item.label[lang]).join(', ') || '—';
    const amount = calculateEstimate();
    return [
      label('Lumeli — Project brief', 'Lumeli — Projektna specifikacija'),
      label('Project type', 'Tip projekta') + ': ' + type,
      label('Scope', 'Obseg') + ': ' + scope,
      label('Features', 'Funkcionalnosti') + ': ' + features,
      label('Timeline', 'Časovni okvir') + ': ' + timeline,
      label('Budget', 'Proračun') + ': ' + budget,
      label('Non-binding estimate', 'Nezavezujoča ocena') + ': ' + (amount === null ? '—' : amount.toLocaleString(english ? 'en-GB' : 'sl-SI') + ' EUR'),
      label('Name', 'Ime') + ': ' + state.contact.name,
      label('Email', 'E-pošta') + ': ' + state.contact.email,
      label('Company', 'Podjetje') + ': ' + state.contact.company,
      label('Notes', 'Opombe') + ': ' + state.contact.message,
    ].join('\n');
  };

  const handleSubmit = () => {
    const subject = english ? 'Lumeli project enquiry' : 'Povpraševanje za projekt Lumeli';
    window.location.href = 'mailto:' + COMPANY_INFO.contact.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(createBrief());
    setSubmitted(true);
  };

  const downloadBrief = () => {
    const url = URL.createObjectURL(new Blob([createBrief()], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'lumeli-project-brief.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const currentStep = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <section className="py-20 bg-[#fbfaf6]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    i < step
                      ? 'bg-[#20362d] text-white'
                      : i === step
                      ? 'bg-[#b46b56] text-white'
                      : 'bg-[#e8ebe2] text-[#a65b47]'
                  }`}
                >
                  {i < step ? '✓' : s.icon}
                </div>
                {i < STEPS.length - 1 && <div className="hidden sm:block w-24 h-1 bg-[#e8ebe2] mx-2" />}
              </div>
            ))}
          </div>
          <div className="h-1 bg-[#e8ebe2] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#b46b56] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl border border-[#e0e6e0] p-8 sm:p-10">
          <div className="mb-8">
            <span className="text-sm font-semibold text-[#b46b56] uppercase tracking-wide">
              {english ? `Step ${step + 1} of ${STEPS.length}` : `Korak ${step + 1} od ${STEPS.length}`}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#20362d]">
              {english ? currentStep.label.en : currentStep.label.sl}
            </h2>
          </div>

          {step === 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PROJECT_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => {
                    setState(prev => ({ ...prev, type: type.id }));
                    handleNext();
                  }}
                  className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                    state.type === type.id
                      ? 'border-[#b46b56] bg-[#fdf8f7]'
                      : 'border-[#e0e6e0] hover:border-[#b46b56] hover:bg-[#fbfaf6]'
                  }`}
                >
                  <span className="text-3xl block mb-2">{STEPS[0].icon}</span>
                  <h3 className="font-semibold text-[#20362d] mb-1">{english ? type.label.en : type.label.sl}</h3>
                  <p className="text-sm text-[#53675d]">{english ? type.desc.en : type.desc.sl}</p>
                  <div className="mt-3 text-lg font-semibold text-[#b46b56]">€{type.basePrice.toLocaleString()}+</div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="grid sm:grid-cols-3 gap-4">
              {SCOPE_OPTIONS.map(scope => (
                <button
                  key={scope.id}
                  onClick={() => {
                    setState(prev => ({ ...prev, scope: scope.id }));
                    handleNext();
                  }}
                  className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                    state.scope === scope.id
                      ? 'border-[#b46b56] bg-[#fdf8f7]'
                      : 'border-[#e0e6e0] hover:border-[#b46b56] hover:bg-[#fbfaf6]'
                  }`}
                >
                  <span className="text-3xl block mb-2">{STEPS[1].icon}</span>
                  <h3 className="font-semibold text-[#20362d] mb-1">{english ? scope.label.en : scope.label.sl}</h3>
                  <p className="text-sm text-[#53675d] mb-3">{english ? scope.desc.en : scope.desc.sl}</p>
                  <div className="text-lg font-semibold text-[#b46b56]">×{scope.multiplier}</div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <p className="text-[#53675d] mb-4">{english ? 'Select all that apply. Each adds to the estimate.' : 'Izberite vse, kar je potrebno. Vsaka dodatek povečuje oceno.'}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {FEATURES.map(feature => (
                  <label
                    key={feature.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      state.features.includes(feature.id)
                        ? 'border-[#b46b56] bg-[#fdf8f7]'
                        : 'border-[#e0e6e0] hover:border-[#b46b56]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={state.features.includes(feature.id)}
                      onChange={e => {
                        setState(prev => ({
                          ...prev,
                          features: e.target.checked
                            ? [...prev.features, feature.id]
                            : prev.features.filter(f => f !== feature.id),
                        }));
                      }}
                      className="w-5 h-5 accent-[#b46b56] cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-[#20362d]">{english ? feature.label.en : feature.label.sl}</div>
                      <div className="text-sm text-[#b46b56]">+ €{feature.price.toLocaleString()}</div>
                    </div>
                  </label>
                ))}
              </div>
              <button
                onClick={handleNext}
                className="mt-6 w-full sm:w-auto bg-[#20362d] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#365245] transition-colors"
              >
                {english ? 'Continue' : 'Naprej'}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-3 gap-4">
              {TIMELINE_OPTIONS.map(timeline => (
                <button
                  key={timeline.id}
                  onClick={() => {
                    setState(prev => ({ ...prev, timeline: timeline.id }));
                    handleNext();
                  }}
                  className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                    state.timeline === timeline.id
                      ? 'border-[#b46b56] bg-[#fdf8f7]'
                      : 'border-[#e0e6e0] hover:border-[#b46b56] hover:bg-[#fbfaf6]'
                  }`}
                >
                  <span className="text-3xl block mb-2">{STEPS[3].icon}</span>
                  <h3 className="font-semibold text-[#20362d] mb-1">{english ? timeline.label.en : timeline.label.sl}</h3>
                  <div className="text-lg font-semibold text-[#b46b56]">{timeline.multiplier === 1.0 ? 'Standard' : timeline.multiplier > 1.0 ? '+30%' : '-10%'}</div>
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BUDGET_RANGES.map(budget => (
                <button
                  key={budget.id}
                  onClick={() => {
                    setState(prev => ({ ...prev, budget: budget.id }));
                  }}
                  className={`p-6 rounded-xl border-2 transition-all text-center ${
                    state.budget === budget.id
                      ? 'border-[#b46b56] bg-[#fdf8f7]'
                      : 'border-[#e0e6e0] hover:border-[#b46b56] hover:bg-[#fbfaf6]'
                  }`}
                >
                  <span className="text-3xl block mb-2">{STEPS[4].icon}</span>
                  <h3 className="font-semibold text-[#20362d]">{english ? budget.label.en : budget.label.sl}</h3>
                </button>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4 max-w-xl">
              <p className="text-[#53675d] mb-6">{english ? 'Tell us about yourself so we can prepare a detailed proposal.' : 'Podajte svoje podatke, da vam pripravimo podrobno ponudbo.'}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder={english ? 'Your name' : 'Vaše ime'}
                  value={state.contact.name}
                  onChange={e => setState(prev => ({ ...prev, contact: { ...prev.contact, name: e.target.value } }))}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0e6e0] bg-white text-[#20362d] placeholder:text-[#a65b47] focus:border-[#b46b56] focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder={english ? 'Email address' : 'E-poštni naslov'}
                  value={state.contact.email}
                  onChange={e => setState(prev => ({ ...prev, contact: { ...prev.contact, email: e.target.value } }))}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0e6e0] bg-white text-[#20362d] placeholder:text-[#a65b47] focus:border-[#b46b56] focus:outline-none transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder={english ? 'Company (optional)' : 'Podjetje (izbirno)'}
                value={state.contact.company}
                onChange={e => setState(prev => ({ ...prev, contact: { ...prev.contact, company: e.target.value } }))}
                className="w-full px-4 py-3 rounded-lg border border-[#e0e6e0] bg-white text-[#20362d] placeholder:text-[#a65b47] focus:border-[#b46b56] focus:outline-none transition-colors"
              />
              <textarea
                placeholder={english ? 'Project details, goals, references...' : 'Podrobnosti projekta, cilji, reference...'}
                value={state.contact.message}
                onChange={e => setState(prev => ({ ...prev, contact: { ...prev.contact, message: e.target.value } }))}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-[#e0e6e0] bg-white text-[#20362d] placeholder:text-[#a65b47] focus:border-[#b46b56] focus:outline-none transition-colors resize-y"
              />
              <button
                onClick={handleSubmit}
                disabled={!state.contact.name || !state.contact.email}
                className="w-full sm:w-auto bg-[#b46b56] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#a65b47] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {english ? 'Open email draft' : 'Odpri osnutek e-pošte'}
              </button>
              <button type="button" onClick={downloadBrief} className="w-full sm:w-auto border border-[#416b59] text-[#20362d] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8ebe2] transition-colors">
                {english ? 'Download project brief (.txt)' : 'Prenesi projektno specifikacijo (.txt)'}
              </button>
              <p className="text-sm text-[#53675d]">
                {english ? 'Your project brief stays on your device until you choose to send it by email.' : 'Specifikacija ostane na vaši napravi, dokler je sami ne pošljete po e-pošti.'}
              </p>
              {submitted && (
                <p className="text-center text-sm text-[#53675d]">
                  {english ? 'Send the draft from your email app. No enquiry has been sent automatically.' : 'Osnutek pošljite iz svojega e-poštnega programa. Povpraševanje ni bilo samodejno poslano.'}
                </p>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex justify-between pt-6 border-t border-[#e0e6e0]">
            <button
              onClick={handleBack}
              disabled={step === 0}
              className="px-6 py-3 rounded-lg border border-[#e0e6e0] text-[#53675d] font-medium hover:bg-[#fbfaf6] transition-colors disabled:opacity-50"
            >
              {english ? 'Back' : 'Nazaj'}
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={
                  (step === 0 && !state.type) ||
                  (step === 1 && !state.scope) ||
                  (step === 3 && !state.timeline) ||
                  (step === 4 && !state.budget)
                }
                className="px-8 py-3 rounded-lg bg-[#20362d] text-white font-semibold hover:bg-[#365245] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {english ? 'Continue' : 'Naprej'}
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!state.contact.name || !state.contact.email}
                className="px-8 py-3 rounded-lg bg-[#b46b56] text-white font-semibold hover:bg-[#a65b47] transition-colors disabled:opacity-50"
              >
                {english ? 'Open email draft' : 'Odpri osnutek e-pošte'}
              </button>
            )}
          </div>
        </div>

        {/* Estimate Summary & PDF Download */}
        {estimate && step >= 4 && (
          <div className="mt-8 p-6 bg-[#fdf8f7] rounded-xl border border-[#f5ebe9]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-[#20362d] flex items-center gap-2">
                <span className="text-xl">{STEPS[4].icon}</span>
                {english ? 'Estimated investment' : 'Ocenjena naložba'}
              </h3>
              <button
                onClick={generatePDF}
                disabled={downloading}
                className="px-4 py-2 rounded-lg border border-[#b46b56] text-[#b46b56] text-sm font-semibold hover:bg-[#fdf8f7] transition-colors disabled:opacity-50"
              >
                {downloading
                  ? (english ? 'Generating...' : 'Generiranje...')
                  : (english ? 'Download PDF' : 'Prenesi PDF')}
              </button>
            </div>
            <div className="text-4xl font-bold text-[#b46b56]">€{estimate.toLocaleString()}</div>
            <p className="mt-2 text-sm text-[#53675d]">
              {english ? 'Non-binding estimate. Final price depends on detailed requirements.' : 'Nezavezujoča ocena. Končna cena je odvisna od podrobnih zahtev.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}