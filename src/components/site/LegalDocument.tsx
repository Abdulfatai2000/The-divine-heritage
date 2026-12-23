import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocumentProps {
  sections: LegalSection[];
  note?: string;
}

/** Editorial document layout shared by privacy, terms and policies. */
export function LegalDocument({ sections, note }: LegalDocumentProps) {
  return (
    <section className="aurora-light grid-overlay grid-overlay-light relative overflow-hidden">
      <Container size="wide" className="relative z-[2] py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Contents</p>
              <ol className="glass-light clip-tag mt-6 space-y-1 p-4 shadow-card">
                {sections.map((section, i) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${i + 1}`}
                      className="flex min-h-[44px] items-center gap-4 px-3 py-3 transition duration-300 hover:translate-x-1 hover:text-primary"
                    >
                      <span className="font-display font-bold uppercase tracking-tight text-brass">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display font-bold uppercase tracking-tight text-xl leading-tight">{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
              {note && (
                <p className="mt-8 max-w-sm font-medium leading-relaxed text-muted-foreground">
                  {note}
                </p>
              )}
              <Link
                href="/policies"
                className="mt-8 inline-flex min-h-[44px] items-center gap-3 font-sans text-[0.7rem] font-bold uppercase tracking-[0.22em] text-brass transition duration-300 hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                All policies
              </Link>
            </div>
          </aside>

          <div className="clip-corner border border-primary/12 bg-card px-7 py-4 shadow-card sm:px-10 lg:col-span-8">
            {sections.map((section, i) => (
              <section
                key={section.heading}
                id={`section-${i + 1}`}
                className="scroll-mt-32 border-t border-border py-10 first:border-t-0"
              >
                <p className="font-display font-bold uppercase tracking-tight text-lg text-brass">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-3 font-display font-bold uppercase tracking-tight text-3xl leading-tight sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-6 max-w-[68ch] space-y-5 text-lg leading-relaxed text-foreground/88">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="aurora grid-overlay clip-corner relative text-ink-foreground shadow-editorial mt-6 overflow-hidden p-8 sm:p-10">
              <div className="relative z-[2] flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="eyebrow">Questions</p>
                  <p className="mt-3 max-w-md font-display font-bold uppercase tracking-tight text-2xl leading-tight">
                    Anything unclear? Write to us and we will explain.
                  </p>
                </div>
                <Link href="/contact" className="btn btn-gold">
                  Contact us
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
