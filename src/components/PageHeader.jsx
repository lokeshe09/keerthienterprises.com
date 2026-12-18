import LoopVideo from "./LoopVideo";

// Photographic (or video) title band for inner pages. The subtitle sits on a
// frosted glass plate over the picture; the header bar floats transparently above it.
export default function PageHeader({ title, subtitle, image, video, position = "center", children }) {
  const mediaClass = "absolute inset-0 w-full h-full object-cover";
  const mediaStyle = { objectPosition: position };

  return (
    <section className="relative min-h-[460px] md:min-h-[560px] flex items-end text-white overflow-hidden bg-ink">
      {video ? (
        <LoopVideo src={video} poster={image} eager className={mediaClass} style={mediaStyle} />
      ) : (
        <img src={image} alt="" className={mediaClass} style={mediaStyle} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

      <div className="relative w-full max-w-[1320px] mx-auto px-5 md:px-8 pt-36 pb-12 md:pb-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <h1 className="rise font-display text-[44px] leading-[0.95] min-[400px]:text-[52px] sm:text-7xl md:text-[88px] xl:text-[96px]">{title}</h1>
        {(subtitle || children) && (
          <div className="rise glass-dark rounded-md p-5 md:p-6 max-w-sm" style={{ "--d": "0.15s" }}>
            {subtitle && <p className="text-[15px] md:text-base text-white/85 leading-relaxed">{subtitle}</p>}
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
