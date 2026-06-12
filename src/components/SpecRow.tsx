export function SpecRow({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="spec-row">
      <span className="text-foreground/65">{label}</span>
      <span className="mono-stat text-foreground">
        {value}
        {unit && <span className="ml-1 text-foreground/55 text-sm">{unit}</span>}
      </span>
    </div>
  );
}
