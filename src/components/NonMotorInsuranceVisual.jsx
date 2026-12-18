import { useNavigate } from "react-router-dom";
import { MessageSquare, Store, Box, Scale, ShieldCheck } from "lucide-react";
import ServiceShell from "./ServiceShell";
import nonMotorPoster from "../assets/svc-nonmotor.webp";
import nonMotorVideo from "../assets/svc-nonmotor.mp4";

export default function NonMotorInsuranceVisual() {
  const navigate = useNavigate();
  const nonMotorBenefits = [
    { title: "Property & Fire", icon: Store },
    { title: "Marine & Cargo", icon: Box },
    { title: "Liability Cover", icon: Scale },
    { title: "Shop & Business", icon: ShieldCheck }
  ];

  return (
    <ServiceShell
      tone="paper"
      reverse
      badge="Business Security"
      title="Non-Motor Insurance"
      photo={nonMotorPoster}
      video={nonMotorVideo}
      photoPos="center center"
      items={nonMotorBenefits}
      cta={
        <button onClick={() => navigate("/contact")} className="btn btn-ink">
          <MessageSquare size={16} /> Get Commercial Quote
        </button>
      }
    />
  );
}
