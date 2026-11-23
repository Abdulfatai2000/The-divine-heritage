import { PageHeader } from '@/components/site/PageHeader';
import { QualificationsCredentials } from '@/features/credentials/components/QualificationsCredentials';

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
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Mr <em className="text-gold italic">Emmanuel</em>
          </>
        }
        intro="Author, creative and teacher dedicated to purpose, faith and generational impact."
      />

      {/* Narrative & Profile Section */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full border border-gold/60" />
          <img
            src="/images/profile/hero-study.jpg"
            alt="Portrait placeholder for Mr Emmanuel"
            className="relative aspect-[4/5] w-full object-cover shadow-card"
          />
        </div>

        <div className="space-y-6 text-lg leading-relaxed flex flex-col justify-center">
          <p className="font-serif text-3xl text-primary leading-snug md:text-4xl">
            A life devoted to words, design and the development of people.
          </p>
          <p className="text-foreground/90">
            Mr Emmanuel writes and creates to help people discover the riches within them. His work spans books, design for churches, schools and businesses, and programmes that equip a new generation.
          </p>
          <p className="text-foreground/80">
            Guided by a mandate of stewardship and divine excellence, his literary and creative publications aim to provide clarity, moral courage, and actionable wisdom for individuals stepping into their defining seasons.
          </p>
        </div>
      </section>

      {/* Qualifications & Credentials Section */}
      <section className="border-t border-border bg-secondary/20 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <QualificationsCredentials />
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">Values</p>
          <h2 className="mt-4 text-4xl font-serif md:text-5xl text-ink-foreground">
            Foundational convictions
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {values.map((val, i) => (
              <div key={val.title} className="border-t border-gold pt-6">
                <span className="font-serif text-2xl text-gold font-semibold">0{i + 1}</span>
                <h3 className="mt-3 text-3xl font-serif text-ink-foreground">{val.title}</h3>
                <p className="mt-3 text-sm text-ink-foreground/70 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
