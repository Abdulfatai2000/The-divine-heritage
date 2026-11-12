export default function RootLoading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center p-6 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-heritage-gold-200 border-t-heritage-gold-600" />
      <p className="mt-4 font-serif text-sm tracking-widest text-muted-foreground uppercase">
        Loading The Divine Heritage...
      </p>
    </div>
  );
}
