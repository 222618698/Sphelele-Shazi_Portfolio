import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  const whatsappHref = `https://wa.me/27614281286?text=${encodeURIComponent(
    `Hi Sphelele, my name is ${name || "___"}. I'd like to enquire about booking you for ${
      eventDate || "an event on ___"
    }. ${message}`
  )}`;

  return (
    <section id="xhumana" className="bg-ink py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-4 text-center">
          V. Xhumana — Connect
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-parchment mb-12 text-center">
          Book Sphelele for your service
        </h2>

        <div className="space-y-5 mb-10">
          <div>
            <label
              htmlFor="name"
              className="block font-body text-xs uppercase tracking-wide text-parchment-dim mb-2"
            >
              Your name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-charcoal border border-gold/20 rounded-sm px-4 py-3 font-body text-parchment focus:border-gold outline-none"
              placeholder="Full name"
            />
          </div>
          <div>
            <label
              htmlFor="date"
              className="block font-body text-xs uppercase tracking-wide text-parchment-dim mb-2"
            >
              Event date
            </label>
            <input
              id="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full bg-charcoal border border-gold/20 rounded-sm px-4 py-3 font-body text-parchment focus:border-gold outline-none"
              placeholder="e.g. 14 September 2026"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block font-body text-xs uppercase tracking-wide text-parchment-dim mb-2"
            >
              Tell him about the event
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full bg-charcoal border border-gold/20 rounded-sm px-4 py-3 font-body text-parchment focus:border-gold outline-none resize-none"
              placeholder="Church, occasion, expected attendance..."
            />
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gold text-ink font-body font-semibold text-sm rounded-sm hover:bg-gold-light transition-colors"
          >
            Send via WhatsApp
          </a>
        </div>

        <div className="flex flex-wrap gap-6 justify-center border-t border-gold/15 pt-8">
          <a
            href="tel:+27614281286"
            className="font-body text-sm text-parchment-dim hover:text-gold transition-colors"
          >
            061 428 1286
          </a>
          <a
            href="https://www.instagram.com/sphelele_shazi/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-parchment-dim hover:text-gold transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.threads.net/@sphelele_shazi"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-parchment-dim hover:text-gold transition-colors"
          >
            Threads
          </a>
        </div>
      </div>
    </section>
  );
}
