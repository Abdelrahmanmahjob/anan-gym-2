type RiyalSymbolProps = {
  label: string;
  className?: string;
};

export function RiyalSymbol({ label, className = "" }: RiyalSymbolProps) {
  return <span className={`c2-riyal-symbol ${className}`} role="img" aria-label={label} />;
}
