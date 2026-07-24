export default function Footer() {
  return (
    <footer className="bg-ink border-t border-gold/10 py-10 px-6 text-center">
      <p className="font-display italic text-gold-light text-lg mb-2">Sphelele Shazi</p>
      <p className="font-body text-xs text-parchment-dim/60 tracking-wide">
        © {new Date().getFullYear()} Sphelele Shazi Ministries. All rights reserved.
      </p>
    </footer>
  );
}
