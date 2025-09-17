export default function TransactionsListMobile({ data=[] }) {
  return (
    <div className="space-y-2">
      {data.map(t => (
        <div key={t.id} className="rounded-xl border bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{t.description}</span>
            <span className={`text-sm ${t.amount>=0?'text-emerald-600':'text-rose-600'}`}>R$ {t.amount.toFixed(2)}</span>
          </div>
          <div className="mt-1 text-xs text-gray-500">
            {new Date(t.date).toLocaleString('pt-BR')} · {t.category}
          </div>
        </div>
      ))}
    </div>
  )
}
