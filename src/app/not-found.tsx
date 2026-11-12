import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-8 shadow-card">
        <span className="font-serif text-5xl font-bold text-heritage-gold-600">404</span>
        <h2 className="mt-4 font-serif text-2xl font-bold tracking-tight text-foreground">
          Page Not Found
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The publication, resource, or destination you are seeking cannot be located.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-heritage-gold-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Return to The Divine Heritage
          </Link>
        </div>
      </div>
    </div>
  );
}
