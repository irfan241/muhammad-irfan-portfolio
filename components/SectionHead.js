// Consistent section heading: small mono kicker + title + optional intro.
export default function SectionHead({ kicker, title, id, children }) {
  return (
    <div className="max-w-[720px] mb-12">
      <p className="font-mono text-[13px] font-semibold text-accent tracking-[0.06em] uppercase flex items-center gap-2.5 mb-3.5 before:content-[''] before:w-[30px] before:h-0.5 before:bg-accent before:rounded-sm">
        {kicker}
      </p>
      <h2
        id={id}
        className="text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.015em]"
      >
        {title}
      </h2>
      {children ? <p className="text-muted mt-3.5 text-[17px]">{children}</p> : null}
    </div>
  );
}
