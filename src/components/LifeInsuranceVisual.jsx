import { useNavigate } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import ServiceShell from "./ServiceShell";
import lifePoster from "../assets/svc-life.webp";
import lifeVideo from "../assets/svc-life.mp4";

export default function LifeInsuranceVisual() {
  const navigate = useNavigate();
  const coverageOptions = [
    { title: "Term Insurance", desc: "Pure protection cover" },
    { title: "Whole Life", desc: "Lifetime coverage" },
    { title: "ULIP", desc: "Investment + Insurance" },
    { title: "Retirement", desc: "Pension planning" }
  ];

  return (
    <ServiceShell
      tone="paper"
      badge="Secure Tomorrow"
      title="Life Insurance"
      photo={lifePoster}
      video={lifeVideo}
      photoPos="center center"
      items={coverageOptions}
      cta={
        <button onClick={() => navigate("/contact")} className="btn btn-ink">
          <MessageSquare size={16} /> Consult Expert
        </button>
      }
    />
  );
}
