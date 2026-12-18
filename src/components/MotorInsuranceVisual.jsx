import { MessageSquare } from "lucide-react";
import ServiceShell from "./ServiceShell";
import motorPoster from "../assets/svc-motor.webp";
import motorVideo from "../assets/svc-motor.mp4";

export default function MotorInsuranceVisual() {
  return (
    <ServiceShell
      tone="ink"
      badge="Expert Choice"
      title="Motor Insurance"
      photo={motorPoster}
      video={motorVideo}
      photoPos="center center"
      cta={
        <a
          href="https://wa.me/916309832224?text=Hi, I am interested in Motor Insurance Quote."
          target="_blank"
          rel="noreferrer"
          className="btn btn-gold"
        >
          <MessageSquare size={16} /> Enquiry
        </a>
      }
    />
  );
}
