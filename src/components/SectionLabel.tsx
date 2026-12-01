type SectionLabelProps = {
  children: string;
  tone?: "light" | "dark";
};

export function SectionLabel({ children, tone = "light" }: SectionLabelProps) {
  return (
    <p className={`section-label section-label--${tone}`}>
      <span className="section-label__rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
