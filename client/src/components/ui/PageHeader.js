export default function PageHeader({ title, children, actions }) {
  return (
    <header className="border-b bg-[var(--wash)] py-10 sm:py-14" style={{ borderColor: "var(--rule)" }}>
      <div className="shell">
        <div className="eyebrow-rule" />
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {children && <p className="lede">{children}</p>}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}
