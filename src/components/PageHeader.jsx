import LoopVideo from "./LoopVideo";

// Opening of every inner page, product-page style: big headline and intro on ink,
// then a wide cinematic panel (video or photo) with a frosted caption.
export default function PageHeader({ eyebrow, title, intro, image, video, position = "center", caption, children }) {
  const mediaClass = "absolute inset-0 w-full h-full object-cover";
  const mediaStyle = { objectPosition: position };

  return (
    <section className="bg-ink text-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 pt-36 md:pt-44 pb-12 md:pb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          {eyebrow && <p className="rise text-sm font-medium text-gold-light">{eyebrow}</p>}
          <h1 className="rise display text-[clamp(2.75rem,7vw,6.5rem)] mt-4" style={{ "--d": "0.06s" }}>
            {title}
          </h1>
        </div>
        <div className="lg:col-span-5 lg:pb-3">
          {intro && (
            <p className="rise text-lg md:text-xl text-white/70 leading-relaxed max-w-lg" style={{ "--d": "0.14s" }}>
              {intro}
            </p>
          )}
          {children && <div className="rise mt-8" style={{ "--d": "0.2s" }}>{children}</div>}
        </div>
      </div>

      {image && (
        <div className="max-w-[1320px] mx-auto px-3 sm:px-5 md:px-8 pb-3 sm:pb-5 md:pb-8">
          <div className="rise relative overflow-hidden rounded-[20px] md:rounded-[28px] aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] bg-navy" style={{ "--d": "0.24s" }}>
            {video ? (
              <LoopVideo src={video} poster={image} eager className={mediaClass} style={mediaStyle} />
            ) : (
              <img src={image} alt="" className={mediaClass} style={mediaStyle} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            {caption && (
              <p className="glass-dark absolute left-4 bottom-4 md:left-6 md:bottom-6 rounded-full px-4 py-2 text-[13px] text-white/90">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
