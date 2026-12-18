import { useNavigate } from "react-router-dom";
import { MessageSquare, Users, User, Activity, CreditCard } from "lucide-react";
import ServiceShell from "./ServiceShell";
import healthPoster from "../assets/svc-health.webp";
import healthVideo from "../assets/svc-health.mp4";

export default function HealthInsuranceVisual() {
  const navigate = useNavigate();
  const healthBenefits = [
    { title: "Family Floater", icon: Users },
    { title: "Individual Cover", icon: User },
    { title: "Critical Illness", icon: Activity },
    { title: "Cashless Hosp.", icon: CreditCard }
  ];

  return (
    <ServiceShell
      tone="white"
      reverse
      badge="Complete Protection"
      title="Health Insurance"
      photo={healthPoster}
      video={healthVideo}
      photoPos="center center"
      items={healthBenefits}
      cta={
        <button onClick={() => navigate("/contact")} className="btn btn-ink">
          <MessageSquare size={16} /> Get Expert Quote
        </button>
      }
    />
  );
}
