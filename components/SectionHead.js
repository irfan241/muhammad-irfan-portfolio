// Section heading: mono kicker, title left and intro
// sitting to the right on wide screens instead of stacked template style.
export default function SectionHead({ kicker, title, id, children }) {
  return (
    <div className="reveal mb-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-x-12 gap-y-4 items-start">
      <div>
        <p className="font-mono text-[12.5px] font-medium text-accent tracking-[0.12em] uppercase mb-3">
          {kicker}
        </p>
        <h2 id={id} className="text-[clamp(30px,4vw,42px)] tracking-[-0.01em]">
          {title}
        </h2>
      </div>
      {children ? <p className="text-muted text-[16.5px] max-w-[42ch] lg:pt-[38px]">{children}</p> : null}
    </div>
  );
}
