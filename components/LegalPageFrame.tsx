import type { ReactNode } from 'react';
import PageIntro from '@/components/PageIntro';

type Props = {
  english?: boolean;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function LegalPageFrame({ english = false, eyebrow, title, description, children }: Props) {
  return (
    <main id="main" lang={english ? 'en' : 'sl'}>
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <section className="bg-white px-5 py-20 sm:px-8">
        <article className="mx-auto max-w-3xl space-y-10 text-base leading-8 text-[#425b4e]">
          {children}
        </article>
      </section>
    </main>
  );
}
