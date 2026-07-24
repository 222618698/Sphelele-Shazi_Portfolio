import flyer from "../assets/images/IMG_0770.png";

export default function UpcomingEvent() {
  return (
    <section id="umcimbi" className="bg-ink py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-4 text-center">
          III. Umcimbi — The Worship Night
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-parchment mb-12 text-center">
          Guest Artist Appearance
        </h2>

        <div className="grid md:grid-cols-[260px_1fr] gap-8 items-start">
          <img
            src={flyer}
            alt="AFM Emthonjeni Ministries Worship Night flyer"
            className="w-full max-w-[260px] mx-auto rounded-sm border border-gold/30"
          />

          <div className="relative bg-maroon-dark border border-gold/30 rounded-sm overflow-hidden">
            <div className="grid sm:grid-cols-[auto_1fr]">
              <div className="bg-maroon flex flex-col items-center justify-center px-8 py-10 sm:border-r border-dashed border-gold/40">
                <span className="font-display text-6xl text-gold leading-none">28</span>
                <span className="font-body text-sm tracking-[0.3em] uppercase text-gold-light mt-2">
                  Aug 2026
                </span>
                <span className="font-body text-xs text-parchment-dim mt-1">6:00 PM</span>
              </div>

              <div className="px-8 py-10">
                <h3 className="font-display text-2xl text-parchment mb-1">
                  Worship Night Fundraiser
                </h3>
                <p className="font-body text-sm text-gold-light mb-4">
                  Emthonjeni Ministries · AFM of SA
                </p>
                <p className="font-body text-sm text-parchment-dim leading-relaxed mb-6">
                  Mzinyathi, Ngakwa Seme · Tickets R250 – R350 · Available via Webtickets, Pick n
                  Pay and Boxer
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:+27614281286"
                    className="px-6 py-3 bg-gold text-ink font-body font-semibold text-sm rounded-sm hover:bg-gold-light transition-colors"
                  >
                    Call to book · 061 428 1286
                  </a>
                  <a
                    href="https://www.webtickets.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-gold/50 text-gold font-body font-semibold text-sm rounded-sm hover:bg-gold/10 transition-colors"
                  >
                    Find tickets
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
