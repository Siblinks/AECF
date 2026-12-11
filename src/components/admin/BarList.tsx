interface BarListProps {
  data: [string, number][];
  barClass: string;
  emptyText?: string;
  labelWidth?: string;
}

export default function BarList({ data, barClass, emptyText = 'No data yet.', labelWidth = 'w-28' }: BarListProps) {
  if (data.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-6">{emptyText}</p>;
  }
  const max = Math.max(...data.map(([, c]) => c), 1);
  return (
    <div className="space-y-3">
      {data.map(([label, count]) => (
        <div key={label} className="flex items-center gap-3">
          <span className={`text-sm text-slate-600 ${labelWidth} shrink-0 truncate`} title={label}>
            {label}
          </span>
          <div className="flex-1 h-7 bg-slate-100 rounded-lg overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${barClass} rounded-lg flex items-center justify-end px-2 transition-all duration-700`}
              style={{ width: `${(count / max) * 100}%` }}
            >
              <span className="text-xs font-bold text-white">{count}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
