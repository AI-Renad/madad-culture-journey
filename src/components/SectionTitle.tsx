// Decorative section title with ornaments on both sides
const SectionTitle = ({ children, kicker }: { children: React.ReactNode; kicker?: string }) => (
  <div className="text-center mb-10">
    {kicker && <div className="text-xs tracking-[0.3em] text-secondary mb-2">{kicker}</div>}
    <h2 className="font-display text-3xl md:text-4xl text-primary inline-flex items-center gap-4">
      <span className="hidden md:inline-block w-12 h-px bg-gradient-to-l from-transparent via-secondary to-transparent" />
      <span className="text-secondary">✦</span>
      <span>{children}</span>
      <span className="text-secondary">✦</span>
      <span className="hidden md:inline-block w-12 h-px bg-gradient-to-l from-transparent via-secondary to-transparent" />
    </h2>
  </div>
);
export default SectionTitle;
