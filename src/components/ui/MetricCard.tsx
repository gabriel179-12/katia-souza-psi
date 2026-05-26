type MetricCardProps = {
  label: string;
  value: string;
  helper?: string;
};

export function MetricCard({ label, value, helper }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-[#E6D8C4] bg-white p-5 soft-shadow">
      <p className="text-sm font-medium text-[#806B52]">{label}</p>
      <strong className="mt-3 block text-3xl font-semibold text-[#3F3428]">{value}</strong>
      {helper && <span className="mt-2 block text-xs text-[#9A8060]">{helper}</span>}
    </div>
  );
}
