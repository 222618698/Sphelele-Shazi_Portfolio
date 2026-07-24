import heroPortrait from "../assets/images/d241b627-18e6-4624-bf5d-ddd255e93084.jpeg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden bg-ink bg-spotlight py-24">
      <div className="absolute inset-0 bg-stage-glow pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-[1fr_auto] gap-12 items-center">
        <div className="text-center md:text-left order-2 md:order-1">
          <p className="font-body text-xs md:text-sm tracking-[0.35em] uppercase text-gold-light mb-6">
            Recorded Gospel Artist · Songwriter · Worshipper
          </p>

          <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl tracking-tight text-parchment leading-[0.95]">
            Sphelele Shazi
          </h1>

          <div className="w-16 h-px bg-gold mx-auto md:mx-0 my-8" />

          <p className="font-display italic text-lg md:text-xl text-parchment/80 text-balance">
            Ukudumisa. Ukuphila. Ukuphefumula.
          </p>
          <p className="font-body text-sm text-parchment-dim/70 mt-2 tracking-wide">
            Praise. Life. Breath.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#umculo"
              className="px-7 py-3 bg-gold text-ink font-body font-semibold text-sm tracking-wide rounded-sm hover:bg-gold-light transition-colors"
            >
              Stream the music
            </a>
            <a
              href="#umcimbi"
              className="px-7 py-3 border border-gold/60 text-gold font-body font-semibold text-sm tracking-wide rounded-sm hover:bg-gold/10 transition-colors"
            >
              Reserve · Worship Night, 28 Aug
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 relative w-56 sm:w-64 md:w-80 mx-auto">
          <div
            className="absolute -inset-3 border border-gold/30 rounded-sm"
            aria-hidden="true"
          />
          <img
            src={heroPortrait}
            alt="Sphelele Shazi"
            className="relative w-full aspect-[4/5] object-cover object-top rounded-sm"
          />
        </div>
      </div>

      <a
        href="#uhlelo"
        aria-label="Scroll to order of service"
        className="absolute bottom-8 z-10 text-gold/70 hover:text-gold transition-colors motion-safe:animate-bounce"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 4v16m0 0l-6-6m6 6l6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
