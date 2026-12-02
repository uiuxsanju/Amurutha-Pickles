export default function SectionHead({ title, te, sub, align = 'center' }: { title: string; te?: string; sub?: string; align?: 'center' | 'left' }) {
  return (
    <div className={`shead ${align}`}>
      {te && <p className="te shead-te">{te}</p>}
      <h2>{title}</h2>
      <div className="divider" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>
      {sub && <p className="shead-sub">{sub}</p>}
    </div>
  );
}
