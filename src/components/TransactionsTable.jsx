export default function TransactionsTable({ data = [] }) {
return (
<div className="overflow-auto rounded-xl border bg-white">
<table className="min-w-full text-sm">
<thead className="bg-gray-50 text-left text-gray-500">
<tr>
<th className="px-4 py-2">Data</th>
<th className="px-4 py-2">Descrição</th>
<th className="px-4 py-2">Categoria</th>
<th className="px-4 py-2 text-right">Valor (R$)</th>
</tr>
</thead>
<tbody>
{data.map(t => (
<tr key={t.id} className="border-t">
<td className="px-4 py-2">{new Date(t.date).toLocaleString('pt-BR')}</td>
<td className="px-4 py-2 break-words whitespace-normal">{t.description}</td>
<td className="px-4 py-2">{t.category}</td>
<td className={`px-4 py-2 text-right ${t.amount>=0?'text-emerald-600':'text-rose-600'}`}>{t.amount.toFixed(2)}</td>
</tr>
))}
</tbody>
</table>
</div>
)
}