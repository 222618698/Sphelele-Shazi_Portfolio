import photo1 from "../assets/images/1779b192-46a6-4046-9c08-f0840b1c3556.jpeg";
import photo2 from "../assets/images/089b145f-6861-41b3-8387-6bbed9eb78a0.jpeg";
import photo3 from "../assets/images/af294ad3-a42a-43a2-88fe-7fb04fb678a9.jpeg";
import photo4 from "../assets/images/b8208f2d-ca86-422d-924e-e4d170c83b39.jpeg";
import photo5 from "../assets/images/c325ebe1-9731-46ae-87aa-ff4a136b4a7e.jpeg";
import photo6 from "../assets/images/e1c23fbd-7a26-43dc-ba24-36be636cfbd3.jpeg";
import photo7 from "../assets/images/8a1a6861-2ad9-466d-bef0-f8e84949a430.jpeg";
import photo8 from "../assets/images/29fd7f89-da0d-418e-bfb6-e1b4148f5d6f.jpeg";

const photos = [photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8];

export default function Gallery() {
  return (
    <section id="izithombe" className="bg-charcoal py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-body text-xs tracking-[0.35em] uppercase text-gold-dim mb-4 text-center">
          IV. Izithombe — Gallery
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-parchment mb-12 text-center">
          On the platform
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Sphelele Shazi ${index + 1}`}
              className="w-full aspect-square object-cover object-top rounded-sm"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
