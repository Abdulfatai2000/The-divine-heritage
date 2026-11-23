import { PageHeader } from '@/components/site/PageHeader';
import { QualificationsCredentials } from '@/features/credentials/components/QualificationsCredentials';
import { Container } from '@/components/ui/Container';

export const metadata = {
  title: 'About Mr Emmanuel — The Divine Heritage',
  description: 'The story, qualifications, vision and values behind Mr Emmanuel and The Divine Heritage.',
};

const values = [
  {
    title: 'Purpose',
    description: 'Every work begins with a clear reason to exist — rooted in divine mandate and human flourishing.',
  },
  {
    title: 'Excellence',
    description: 'Uncompromising craft, rigorous attention to detail, and enduring quality in everything released.',
  },
  {
    title: 'Faith',
    description: 'Grounded in conviction, moral fortitude, and the lifelong pursuit of biblical truth.',
  },
  {
    title: 'Legacy',
    description: 'Building stewardship, teachings, and institutions that will outlive us to serve the next generation.',
  },
];

export default function AboutPage() {
  return (
    <div className="font-sans">
      <PageHeader
        eyebrow="About"
        title={
          <>
            Mr <em className="text-gold italic font-serif">Emmanuel</em>
          </>
        }
        intro="Author, creative and teacher dedicated to purpose, faith and generational impact."
      />

      {/* Narrative & Profile Section */}
      <section className="section bg-background">
        <Container size="wide" className="grid gap-14 md:grid-cols-2 items-center">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full border border-gold/60" />
            <img
              src="/images/profile/hero-study.jpg"
              alt="Portrait of Mr Emmanuel in study"
              className="relative aspect-portrait w-full object-cover shadow-card rounded-none"
            />
          </div>

          <div className="space-y-6 text-body leading-relaxed flex flex-col justify-center">
            <h2 className="font-serif text-h2 text-primary">
              A life devoted to words, design and the development of people.
            </h2>
            <p className="text-foreground/90">
              Mr Emmanuel writes and creates to help people discover the riches within them. His work spans books, design for churches, schools and businesses, and programmes that equip a new generation.
            </p>
            <p className="text-foreground/80">
              Guided by a mandate of stewardship and divine excellence, his literary and creative publications aim to provide clarity, moral courage, and actionable wisdom for individuals stepping into their defining seasons.
            </p>
          </div>
        </Container>
      </section>

      {/* Qualifications & Credentials Section */}
      <section className="section border-t border-border bg-secondary/20">
        <Container size="wide">
          <QualificationsCredentials />
        </Container>
      </section>

      {/* Values Section */}
      <section className="section bg-ink text-ink-foreground">
        <Container size="wide">
          <p className="eyebrow">Values</p>
          <h2 className="mt-4 font-serif text-h2 text-ink-foreground">
            Foundational convictions
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {values.map((val, i) => (
              <div key={val.title} className="border-t border-gold pt-6">
                <span className="font-serif text-2xl text-gold font-semibold">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-h3 text-ink-foreground">{val.title}</h3>
                <p className="mt-3 text-sm text-ink-foreground/70 leading-relaxed font-sans">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
