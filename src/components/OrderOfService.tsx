const items = [
  { numeral: "I", zulu: "Ubuwena", en: "About", href: "#ubuwena" },
  { numeral: "II", zulu: "Umculo", en: "Music", href: "#umculo" },
  { numeral: "III", zulu: "Umcimbi", en: "The Worship Night", href: "#umcimbi" },
  { numeral: "IV", zulu: "Izithombe", en: "Gallery", href: "#izithombe" },
  { numeral: "V", zulu: "Xhumana", en: "Connect", href: "#xhumana" },
];

export default function OrderOfService() {
  return (
    <section id="uhlelo" className="relative bg-ink py-20 px-6 border-y border-gold/20">
      <div className="max-w-2xl mx-auto">
        <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim text-center mb-3">
          Uhlelo Lwenkonzo
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-parchment text-center mb-12">
          Order of Service
        </h2>

        <ol>
          {items.map((item) => (
            <li key={item.numeral}>
              <a
                href={item.href}
                className="group flex items-baseline gap-5 py-5 border-b border-gold/15 hover:border-gold/50 transition-colors"
              >
                <span className="font-display italic text-gold/70 text-lg w-6 shrink-0">
                  {item.numeral}.
                </span>
                <span className="font-display text-xl md:text-2xl text-parchment group-hover:text-gold transition-colors">
                  {item.zulu}
                </span>
                <span className="font-body text-xs md:text-sm text-parchment-dim tracking-wide ml-auto text-right">
                  {item.en}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
