import { Phone } from "lucide-react";
import useSEO from "../hooks/useSEO";
import PageHeader from "../components/PageHeader";
import SectionNav from "../components/SectionNav";
import MotorInsuranceVisual from "../components/MotorInsuranceVisual";
import HealthInsuranceVisual from "../components/HealthInsuranceVisual";
import LifeInsuranceVisual from "../components/LifeInsuranceVisual";
import NonMotorInsuranceVisual from "../components/NonMotorInsuranceVisual";
import servicesVideo from "../assets/services-video.mp4";
import servicesPoster from "../assets/services-poster.jpg";
import heroPoster from "../assets/hero-poster.jpg";

export default function Services() {
  useSEO({
    title: "Insurance Services | Life, Health, Motor & Non-Motor Insurance India",
    description: "Life Insurance, Health Insurance, Motor Insurance & Non-Motor (Commercial, Property, Fire, Marine) tailored for you. Best rates from top insurers.",
    canonical: "/services",
  });

  const services = [
    { id: "life-insurance", label: "Life Insurance", Visual: LifeInsuranceVisual },
    { id: "health-insurance", label: "Health Insurance", Visual: HealthInsuranceVisual },
    { id: "motor-insurance", label: "Motor Insurance", Visual: MotorInsuranceVisual },
    { id: "non-motor-insurance", label: "Non-Motor Insurance", Visual: NonMotorInsuranceVisual },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader
        title="Our Offerings"
        subtitle="Comprehensive Coverage for your life, health and assets"
        image={servicesPoster}
        video={servicesVideo}
        position="center 60%"
      />

      <SectionNav items={services} />

      {services.map((service) => {
        const Visual = service.Visual;
        return (
          <section key={service.id} id={service.id} className="scroll-mt-[128px]">
            <Visual />
          </section>
        );
      })}

      {/* Closing call band over photography */}
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={heroPoster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
          <div className="glass-dark rounded-md p-8 md:p-12 max-w-xl">
            <h3 className="font-display text-5xl md:text-6xl">Need Help?</h3>
            <p className="mt-4 text-lg text-white/80">Free consultation from our experts 24/7</p>
            <a href="tel:+916309832224" className="btn btn-gold mt-8 tabular">
              <Phone size={17} /> Call +91 63098 32224
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
