import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import stillCity from "../assets/still-city.webp";

export default function Locations() {
  useSEO({
    title: "Office Locations | Keerthi Enterprises India",
    description: "Visit our headquarters in Hyderabad or connect from anywhere in India. Offices at ECIL & Gajularamaram.",
    canonical: "/locations",
  });

  const locations = [
    {
      id: "ecil",
      name: "Head Office - ECIL",
      address: "H No: 42-553/2, Flat No: 104A, 3rd Floor, Green Hills Colony, Opp: Kapra Municipal Office, Moula-ali, Hyderabad – 500062, Telangana State",
      mapUrl: "https://www.google.com/maps/place/17%C2%B028'13.0%22N+78%C2%B033'58.7%22E",
      embed: "https://maps.google.com/maps?hl=en&q=17.4702873,78.5663147&t=m&z=17&output=embed",
      type: "Primary Headquarters"
    },
    {
      id: "gajularamaram",
      name: "Branch - Gajularamaram",
      address: "H.No. 266, 1st Floor, Gajularamaram Road, Near UMCC Hospital, Hyderabad – 500055",
      mapUrl: "https://www.google.com/maps?q=17.5193611,78.42775",
      embed: "https://www.google.com/maps?q=17.5193611,78.42775&z=17&output=embed",
      type: "Regional Branch"
    }
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Our Locations"
        subtitle="Headquartered in Hyderabad, Serving All India"
        image={stillCity}
        position="center 55%"
      />

      {locations.map((loc, i) => (
        <section key={loc.id} id={loc.id} className={i === 0 ? "bg-paper" : "bg-white border-y border-line"}>
          <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-24 grid gap-12 lg:grid-cols-12 items-center">
            <div className={`lg:col-span-5 ${i === 1 ? "lg:order-2 lg:pl-8" : "lg:pr-8"}`}>
              <p className="text-xs text-gold-deep tracking-[0.2em] uppercase">{loc.type}</p>
              <h2 className="font-display text-4xl md:text-6xl leading-[0.95] mt-5">{loc.name}</h2>

              <dl className="mt-10 border-t border-ink/15">
                <div className="flex gap-4 py-5 border-b border-ink/15">
                  <dt><MapPin className="text-gold-deep mt-0.5" size={18} aria-label="Address" /></dt>
                  <dd className="text-[16px] text-slate2 leading-relaxed">{loc.address}</dd>
                </div>
                <div className="flex gap-4 py-5 border-b border-ink/15">
                  <dt><Clock className="text-gold-deep mt-0.5" size={18} aria-label="Hours" /></dt>
                  <dd className="text-[16px] text-slate2">Mon - Sat: 10:00 AM - 6:30 PM</dd>
                </div>
              </dl>

              <a href={loc.mapUrl} target="_blank" rel="noreferrer" className="btn btn-ink mt-10">
                Get Direction <ArrowUpRight size={16} />
              </a>
            </div>

            <div className={`lg:col-span-7 ${i === 1 ? "lg:order-1" : ""}`}>
              <div className="relative h-[340px] md:h-[480px] rounded-md overflow-hidden border border-line bg-line">
                <iframe
                  src={loc.embed}
                  className="w-full h-full border-0 grayscale-[0.85] contrast-[1.05] hover:grayscale-0 transition-[filter] duration-500"
                  loading="lazy"
                  title={`${loc.name} Map`}
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-ink text-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-16 md:py-20 grid gap-8 lg:grid-cols-12 lg:items-center">
          <h2 className="lg:col-span-4 font-display text-4xl md:text-5xl">Pan India Service</h2>
          <ul className="lg:col-span-8 flex flex-wrap gap-x-10 gap-y-4 font-display text-2xl md:text-3xl text-white/80">
            {["Telangana", "Andhra", "Karnataka", "Tamil Nadu", "Maharashtra", "Delhi"].map(s => (
              <li key={s} className="flex items-center gap-10 after:content-['·'] after:text-gold last:after:content-none">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
