import portrait from "../assets/images/25f3472d-1e2d-4e2d-84e2-f6deb21ca25c.jpeg";

export default function About() {
  return (
    <section id="ubuwena" className="bg-ink py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="relative">
            <div
              className="absolute -inset-3 border border-gold/30 rounded-sm"
              aria-hidden="true"
            />
            <img
              src={portrait}
              alt="Portrait of Sphelele Shazi"
              className="relative w-full aspect-[4/5] object-cover rounded-sm"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-4">
            I. Ubuwena — About
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-parchment mb-6">
            A voice raised in worship
          </h2>
          <p className="font-body text-parchment/85 leading-relaxed mb-4">
            Sphelele Shazi is a recorded gospel artist, songwriter and worship leader from South
            Africa, known for leading congregations into praise with songs written from lived
            testimony rather than performance. His 2018 album,{" "}
            <span className="italic text-gold-light">Uhambo noNkulunkulu</span> ("A Journey with
            God"), carried him to a nomination at the Crown Gospel Music Awards that same year.
          </p>
          <p className="font-body text-parchment/85 leading-relaxed">
            He continues to record, write, and appear as a guest worship artist at church
            services, crusades and fundraisers, carrying a ministry built on the belief that every
            song is first an act of prayer.
          </p>
        </div>
      </div>
    </section>
  );
}
