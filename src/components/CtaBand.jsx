import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";
import ctaVideo from "../assets/services-video.mp4";
import ctaPoster from "../assets/services-poster.jpg";
import { HOURS, waLink } from "../data/site";

// Closing call-to-action over the Hyderabad dusk footage.
export default function CtaBand({
  title = "Let's find the right cover for you.",
  text = `Talk to an advisor today. ${HOURS}.`,
  video = ctaVideo,
  poster = ctaPoster,
}) {
  return (
    <section className="bg-white px-3 sm:px-5 md:px-8 py-3 sm:py-5 md:py-8">
      <div className="relative max-w-[1320px] mx-auto overflow-hidden rounded-[20px] md:rounded-[32px] bg-ink text-white">
        <LoopVideo src={video} poster={poster} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/50 to-ink/20" />
        <div className="relative px-6 py-20 sm:px-12 md:px-16 md:py-28 lg:py-36">
          <Reveal className="max-w-2xl">
            <h2 className="display text-[clamp(2.5rem,5.5vw,4.75rem)]">{title}</h2>
            <p className="mt-6 text-lg md:text-xl text-white/75 max-w-lg">{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-gold">
                Get a free quote <ArrowRight size={17} className="arrow" />
              </Link>
              <a
                href={waLink("Hi Keerthi Enterprises, I'd like help choosing insurance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line-light"
              >
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
