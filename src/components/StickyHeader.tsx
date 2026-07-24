export default function StickyHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-sm bg-ink/70 border-b border-gold/10">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <a
          href="#"
          className="font-display text-sm tracking-wide text-parchment hover:text-gold transition-colors"
        >
          Sphelele Shazi
        </a>
        <a
          href="#xhumana"
          className="font-body text-xs uppercase tracking-wide text-gold border border-gold/40 px-4 py-1.5 rounded-sm hover:bg-gold/10 transition-colors"
        >
          Book
        </a>
      </div>
    </header>
  );
}
