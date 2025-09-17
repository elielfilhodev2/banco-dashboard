export default function StatCard({ title, value, subtitle }) {
return (
<div className="rounded-xl border bg-white p-4 shadow-sm">
<div className="text-sm text-gray-500">{title}</div>
<div className="mt-1 text-2xl font-semibold">{value}</div>
{subtitle && <div className="mt-1 text-xs text-gray-400">{subtitle}</div>}
</div>
)
}