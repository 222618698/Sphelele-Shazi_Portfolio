const tracks = [
  "Angisoze Ngabuyela Emumva",
  "Uyalalela Aphendule",
  "I Love Jesus",
  "Akekho Onjengawe",
  "Izibusiso",
  "Usongo Mphira",
];

const videos = [
  {
    id: "UOU4MHsiiac",
    title: "Uyalalela Aphendule — Official Video",
  },
  {
    id: "QDpFfx9O1VI",
    title: "Live Session",
  },
];

export default function Music() {
  return (
    <section id="umculo" className="bg-charcoal py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2">
            <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-4">
              II. Umculo — Music
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-parchment mb-6">
              Uhambo noNkulunkulu
            </h2>
            <p className="font-body text-parchment/80 leading-relaxed mb-6">
              A journey with God, told in isiZulu praise. Stream the full album alongside.
            </p>
            <ul>
              {tracks.map((t) => (
                <li
                  key={t}
                  className="font-body text-sm text-parchment-dim border-b border-gold/10 py-2"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <iframe
              title="Sphelele Shazi — Uhambo noNkulunkulu on Spotify"
              src="https://open.spotify.com/embed/album/4rjz0CKgjzrGITHiQaD2JV?utm_source=generator&theme=0"
              width="100%"
              height="352"
              style={{ borderRadius: "4px", border: "none" }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
            <a
              href="https://open.spotify.com/album/4rjz0CKgjzrGITHiQaD2JV"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start font-body text-xs tracking-wide uppercase text-gold hover:text-gold-light transition-colors underline underline-offset-4"
            >
              Not loading? Open the album on Spotify directly →
            </a>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-gold/15">
          <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-8 text-center">
            Bukela — Watch
          </p>
          <div className="grid sm:grid-cols-2 gap-8">
            {videos.map((v) => (
              <div key={v.id}>
                <div className="aspect-video rounded-sm overflow-hidden border border-gold/20">
                  <iframe
                    title={v.title}
                    src={`https://www.youtube.com/embed/${v.id}`}
                    width="100%"
                    height="100%"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <p className="font-body text-sm text-parchment-dim mt-3">{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
