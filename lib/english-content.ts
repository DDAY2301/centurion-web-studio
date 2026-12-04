import { COMPANY_INFO } from './company-info';

export type ContentCard = { title: string; text: string; items?: string[]; link?: string; linkLabel?: string };
export type EnglishPage = { title: string; eyebrow: string; heading: string; description: string; cards: ContentCard[]; action?: { label: string; href: string } };
export const englishPages: Record<string, EnglishPage> = {
  '': { title: 'Lumeli — websites and digital solutions', eyebrow: 'Lumeli / Digital studio', heading: 'Websites that make an impression.', description: 'We design and develop websites that present your business clearly, confidently and professionally. No generic templates. Every detail considered.', cards: [
    { title: 'Strategy', text: 'We clarify your message, audience and the journey that brings visitors to you.' },
    { title: 'Design', text: 'Visual identity, typography and structure that reflect your business.' },
    { title: 'Development', text: 'Fast, responsive websites with a solid technical foundation and room to grow.' },
    { title: 'Selected projects', text: 'Our work speaks louder than promises. Explore our four website projects.', link: '/en/portfolio', linkLabel: 'Explore our work' },
    { title: 'A great website starts with the right idea.', text: 'We do more than build websites. We help shape a digital presence with purpose, direction and character.', link: '/en/storitve', linkLabel: 'Explore services' }
  ], action: { label: 'Request a quote', href: '/en/ponudba' } },
  'storitve': { title: 'Services', eyebrow: 'Our services', heading: 'From a website to a useful application.', description: 'We design and build purposeful digital products, selecting the technology and specialist support each project actually requires.', cards: [
    { title: 'Modern business websites', text: 'Bespoke design and development using Next.js, React and TypeScript, with responsive layouts and room to grow.' },
    { title: 'Landing pages', text: 'A focused presentation of an offer, event or service with a clear next step.' },
    { title: 'Website redesign', text: 'A fresh perspective on your existing website, from visual identity to the user journey.' },
    { title: 'Custom web applications', text: 'Interactive user journeys, custom features, portals and API connections defined by the project scope; complex integrations can be delivered with specialist partners.' },
    { title: 'SEO and accessibility', text: 'A sound technical structure, readable content and a strong foundation for search engines.' },
    { title: 'Maintenance and improvements', text: 'Updates, technical fixes and gradual growth, even after launch.' }
  ], action: { label: 'Explore packages', href: '/en/paketi' } },
  'paketi': { title: 'Packages', eyebrow: 'Packages', heading: 'The right starting point for every idea.', description: 'Scope and pricing depend on your project goals. These packages describe different ways of working together, rather than fixed quotations.', cards: [
    { title: 'Start', text: 'A clear, attractive web presence for smaller projects.', items: ['Core content structure', 'Responsive design', 'Launch preparation'] },
    { title: 'Business', text: 'A multi-page website focused on services and the user journey.', items: ['Information architecture', 'Multiple content pages', 'Technical SEO foundation', 'Cross-device testing'] },
    { title: 'Custom', text: 'Solutions that need a unique approach and custom functionality.', items: ['Development to an agreed scope', 'Custom user flows', 'Gradual project expansion'] }
  ], action: { label: 'How quotations work', href: '/en/ponudba' } },
  'ponudba': { title: 'Get a quote', eyebrow: 'How we work together', heading: 'A great project starts with a conversation.', description: 'No complicated processes or vague promises. We get to know your project, then define the right solution together.', cards: [
    { title: 'Discuss your idea', text: 'First we understand your goals and your intended audience.' },
    { title: 'Agree on the scope', text: 'We agree on the pages, content and features your project genuinely needs.' },
    { title: 'Prepare a proposal', text: 'We present a suitable approach, project phases and a tailored quotation.' },
    { title: 'Build and verify', text: 'Development includes content review and technical checks before launch.' }
  ], action: { label: 'Contact us', href: '/en/kontakt' } },
  'portfolio': { title: 'Portfolio', eyebrow: 'Selected projects', heading: 'Every great story has its own digital identity.', description: 'Four different projects, four different starting points. Explore their case studies and visit the actual websites.', cards: [
    { title: 'BlogLab', text: 'A digital publication for culture, entertainment, sports and interesting stories.', link: '/en/portfolio/blog-lab', linkLabel: 'Case study' },
    { title: 'Black Raven Solutions', text: 'A digital presentation of the Wilderness Academy and its outdoor programmes.', link: '/en/portfolio/black-raven', linkLabel: 'Case study' },
    { title: 'Zavod ZZT', text: 'A website for the Institute for Green Technology.', link: '/en/portfolio/zavod-zzt', linkLabel: 'Case study' },
    { title: 'Moj Glas Šteje', text: 'A website for the Moj Glas Šteje project.', link: '/en/portfolio/moj-glas-steje', linkLabel: 'Case study' }
  ], action: { label: 'Start a conversation', href: '/en/kontakt' } },
  'portfolio/blog-lab': { title: 'BlogLab — case study', eyebrow: 'Digital publication', heading: 'BlogLab.', description: 'A digital space for culture, entertainment, sports and interesting stories.', cards: [{ title: 'A place for meaningful content', text: 'A media website should help readers find content quickly, with headlines and categories working together. BlogLab illustrates an editorially focused web project.', link: 'https://bloglab.eu', linkLabel: 'Visit website' }], action: { label: 'All projects', href: '/en/portfolio' } },
  'portfolio/black-raven': { title: 'Black Raven Solutions — case study', eyebrow: 'Business presentation website', heading: 'Black Raven Solutions.', description: 'A digital presentation of the Wilderness Academy and its outdoor programmes.', cards: [{ title: 'Experiences rooted in nature', text: 'Black Raven Solutions presents practical courses, camps and other outdoor activities, with a distinctive identity and clear programme discovery.', link: 'https://blackraven.solutions', linkLabel: 'Visit website' }], action: { label: 'All projects', href: '/en/portfolio' } },
  'portfolio/zavod-zzt': { title: 'Zavod ZZT — case study', eyebrow: 'Organisation website', heading: 'Zavod ZZT.', description: 'A website for the Institute for Green Technology.', cards: [{ title: 'A space for green ideas', text: 'The project presents the digital identity of an institute focused on green technology and environmental topics. Specific functionality is assessed through review of the live website.', link: 'https://zavod-zzt.eu', linkLabel: 'Visit website' }], action: { label: 'All projects', href: '/en/portfolio' } },
  'portfolio/moj-glas-steje': { title: 'Moj Glas Šteje — case study', eyebrow: 'Project website', heading: 'Moj Glas Šteje.', description: 'A website for the Moj Glas Šteje project.', cards: [{ title: 'A clear space for a message', text: 'The project is part of our selected website portfolio. We do not claim unverified features or results before reviewing the public version.', link: 'https://mojglassteje.eu', linkLabel: 'Visit website' }], action: { label: 'All projects', href: '/en/portfolio' } },
  'o-nas': { title: 'About us', eyebrow: 'About Lumeli', heading: 'Small details. A big difference.', description: 'Lumeli is a creative digital studio operated by Centurion d.o.o., focused on thoughtful websites and useful digital solutions.', cards: [
    { title: 'Our approach', text: 'Design should say something. Technology should make something possible. We believe in straightforward communication, clear structure and solutions that are a pleasure to use. We start with your project goals and content, not ready-made templates.' },
    { title: 'Maj Klemec', text: 'Director of Centurion d.o.o.' },
    { title: 'Dan F. Grmuša', text: 'Marketing Consultant & Client Relations. Marketing advisory services and client relationships.' }
  ], action: { label: 'Contact us', href: '/en/kontakt' } },
  'kontakt': { title: 'Contact', eyebrow: 'Contact', heading: 'Tell us about your idea.', description: 'A new website, redesign or bespoke project? A conversation about your goals is a good place to start.', cards: [
    { title: 'Together we will find the right direction.', text: 'For our first conversation, it helps to know your business, target audience, desired pages and timeframe. You do not need to prepare everything in advance.' },
    { title: 'Email us', text: 'For enquiries, quotations or project information, contact us directly by email.', link: 'mailto:centurion@klemec.org', linkLabel: 'centurion@klemec.org' },
    { title: 'Email us', text: 'Alternative contact for project information.', link: 'mailto:dan.grmusa@gmail.com', linkLabel: 'dan.grmusa@gmail.com' }
  ], action: { label: 'Explore services', href: '/en/storitve' } },
  'politika-zasebnosti': { title: 'Privacy', eyebrow: 'Privacy', heading: 'Your privacy matters.', description: 'Information about privacy and data processing on the Lumeli website.', cards: [
    { title: 'Data controller', text: 'The data controller is CENTURION, trgovina in storitve, d.o.o., Ob dolenjski železnici 12, 1000 Ljubljana, Slovenia, registration number 9184015000. Lumeli is a brand of the company. Contact: centurion@klemec.org, dan.grmusa@gmail.com.' },
    { title: 'Contact form', text: 'Online enquiries are currently disabled. Before enabling the form, we will explain the processing purpose, legal basis, retention period, recipients and how to exercise your rights.' },
    { title: 'Email enquiries and your rights', text: 'If you contact us by email, we use the data you provide to respond and discuss potential cooperation. Depending on the circumstances, the legal basis is steps taken at your request before entering a contract or our legitimate interest in business communication. You may contact us to exercise applicable rights of access, rectification, erasure, restriction, portability or objection. You may also lodge a complaint with the Slovenian Information Commissioner.', link: 'https://www.ip-rs.si/', linkLabel: 'Information Commissioner' },
    { title: 'Technical services', text: 'Hosting, analytics and cookie details depend on the final production configuration. They will be verified and included in the complete privacy policy.' },
    { title: 'Notice status', text: 'This page is a draft. It does not replace the final legal notice concerning personal data processing.' }
  ], action: { label: 'Back to contact', href: '/en/kontakt' } },
  'kuponi': { title: 'Black Friday coupons', eyebrow: 'Lumeli · Black Friday', heading: '30% off. Four possibilities.', description: 'Choose a coupon for your project and mention BLACKFRIDAY30 when requesting a quotation. The discount applies to the agreed service price.', cards: [
    { title: 'How to use your coupon', text: 'Choose the relevant coupon, save it and mention BLACKFRIDAY30 when requesting a quotation. Third-party costs are excluded unless otherwise agreed.' }
  ], action: { label: 'Explore packages', href: '/en/paketi' } },
  'konfigurator': { title: 'Project Configurator', eyebrow: 'Configure your project', heading: 'Configure your web project.', description: 'Select project type, scope, features and timeline to get a non-binding estimate instantly.', cards: [
    { title: 'Step-by-step process', text: 'Choose project type, scope, features, timeline and budget in a guided flow.' },
    { title: 'Instant estimate', text: 'Get a non-binding cost estimate based on your selections.' },
    { title: 'Detailed proposal', text: 'Submit your contact details for a tailored proposal within 24 hours.' }
  ], action: { label: 'Start configuring', href: '/en/konfigurator' } },
  'politika-piskotkov': { title: 'Cookie Policy', eyebrow: 'Cookie Policy', heading: 'Cookie policy for Lumeli website.', description: 'Information about cookies and similar technologies used on the Lumeli website.', cards: [
    { title: 'What are cookies', text: 'Cookies are small text files stored by websites in your browser. They enable site functionality, analytics and improved user experience.' },
    { title: 'Cookie categories', text: 'Essential (required for site operation), Functional (improved features), Analytics (usage insights), Marketing (targeted advertising). Only essential cookies are used without consent.' },
    { title: 'Managing cookies', text: 'You can change cookie settings in your browser. Most browsers allow blocking or deleting cookies. Disabling essential cookies may prevent parts of the site from working.' },
    { title: 'Detailed list', text: 'Currently only essential cookies for session and security are used. When analytics or marketing cookies are added, they will be listed here with purpose, provider and duration.' },
    { title: 'Consent and withdrawal', text: 'Non-essential cookies require explicit opt-in consent. You may withdraw consent anytime by deleting cookies in browser settings or via our consent manager (to be added when analytics/marketing introduced).' },
    { title: 'Contact', text: 'For questions about cookies, contact us at centurion@klemec.org or dan.grmusa@gmail.com.' }
  ], action: { label: 'Back to contact', href: '/en/kontakt' } },
  'partnerji': { title: 'Partners', eyebrow: 'Partnership Program', heading: 'Grow together with Lumeli.', description: 'We build long-term partnerships with agencies, consultants and technology providers who share our commitment to quality and thoughtful digital products.', cards: [
    { title: 'Referral partner', text: 'Refer clients to us and earn 15% commission on contract value. Dedicated partner dashboard and fast collaboration decisions.', link: '/en/kontakt', linkLabel: 'Become referral partner' },
    { title: 'Technology partner', text: 'Collaborate on complex integrations, API connections and custom requirements. Joint business case development and technical knowledge sharing.', link: '/en/kontakt', linkLabel: 'Become technology partner' },
    { title: 'Agency partner', text: 'White-label delivery under your brand. Special agency terms and priority support for your client projects.', link: '/en/kontakt', linkLabel: 'Become agency partner' }
  ], action: { label: 'Start partnership conversation', href: '/en/kontakt' } },
  'pravno-obvestilo': { title: 'Legal Notice', eyebrow: 'Legal Notice', heading: 'Legal notice for Lumeli website.', description: 'Company registration, contact details, copyright, liability and applicable law.', cards: [
    { title: 'Company and registration', text: 'CENTURION, trgovina in storitve, d.o.o. is the legal entity operating the Lumeli brand. Registered at the District Court of Ljubljana, registration number 9184015000, VAT ID SI91840150.', link: '/en/pravni-podatki', linkLabel: 'Company details' },
    { title: 'Contact', text: 'Email: centurion@klemec.org, dan.grmusa@gmail.com. Website: https://lumeli.net.' },
    { title: 'Responsible person', text: 'The director of Centurion d.o.o. is responsible for editorial content.' },
    { title: 'Copyright', text: 'All content on this website is copyright protected and belongs to Centurion d.o.o. or its licensors. The Lumeli brand and logos are protected trademarks.' },
    { title: 'Liability', text: 'Content is for informational purposes. Centurion d.o.o. does not assume liability for completeness, accuracy, or damages arising from use. External links open in new tabs.' },
    { title: 'Data protection', text: 'Personal data processed per GDPR and ZVOP-2. See Privacy Policy and Cookie Policy for details.', link: '/en/politika-zasebnosti', linkLabel: 'Privacy Policy' },
    { title: 'Terms of use', text: 'Use of this website implies acceptance of terms. See Terms of Service for details.', link: '/en/pogoji-uporabe', linkLabel: 'Terms of Service' },
    { title: 'Applicable law', text: 'Slovenian law applies. Courts in Ljubljana have jurisdiction.' }
  ], action: { label: 'Back to contact', href: '/en/kontakt' } },
  'pogoji-uporabe': { title: 'Terms of Service', eyebrow: 'Terms of Service', heading: 'Terms of service for Lumeli website.', description: 'Conditions governing the use of the Lumeli website and services.', cards: [
    { title: 'Acceptance', text: 'By using this website, you accept these terms. If you do not agree, please do not use the website.' },
    { title: 'Intellectual property', text: 'All content, design and code are owned by Centurion d.o.o. or licensed. Unauthorized copying is prohibited.' },
    { title: 'User conduct', text: 'You may not use the website for unlawful purposes, to transmit harmful code, or to interfere with site operation.' },
    { title: 'No warranty', text: 'The website is provided "as is" without warranties. Centurion d.o.o. disclaims liability for errors, interruptions or damages.' },
    { title: 'External links', text: 'Links to third-party websites are provided for convenience. Centurion d.o.o. is not responsible for their content.' },
    { title: 'Changes', text: 'Terms may be updated. Continued use constitutes acceptance of revised terms.' },
    { title: 'Governing law', text: 'These terms are governed by Slovenian law. Courts in Ljubljana have exclusive jurisdiction.' }
  ], action: { label: 'Back to contact', href: '/en/kontakt' } },
  'pravni-podatki': { title: 'Company Details', eyebrow: 'Company Details', heading: 'Legal entity information for Centurion d.o.o.', description: 'Official registration and contact details for the company operating the Lumeli brand.', cards: [
    { title: 'Legal name', text: 'CENTURION, trgovina in storitve, d.o.o.' },
    { title: 'Trade name / Brand', text: 'Lumeli' },
    { title: 'Address', text: 'Ob dolenjski železnici 12, 1000 Ljubljana, Slovenia' },
    { title: 'Registration number', text: '9184015000' },
    { title: 'VAT ID', text: COMPANY_INFO.registration.vatId },
    { title: 'Court register', text: 'District Court of Ljubljana' },
    { title: 'Activity', text: 'Web design and development, digital services, consulting' },
    { title: 'Contact', text: 'Email: centurion@klemec.org, dan.grmusa@gmail.com. Website: https://lumeli.net.' },
    { title: 'Responsible person', text: 'Director of Centurion d.o.o.' }
  ], action: { label: 'Back to contact', href: '/en/kontakt' } }
};
