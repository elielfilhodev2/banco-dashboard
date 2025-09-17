import { useMemo, useState } from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
import TransactionsTable from "../components/TransactionsTable.jsx";
import TransactionsListMobile from "../components/TransactionsListMobile.jsx";
import { generateTransactions } from '../lib/data'


export default function Transactions() {
const all = useMemo(() => generateTransactions(80), [])
const [q, setQ] = useState('')


const filtered = all.filter(t => {
const s = `${t.description} ${t.category}`.toLowerCase()
return s.includes(q.toLowerCase())
})


return (
<div className="min-h-screen overflow-x-hidden">
<NavBar />
<div className="mx-auto flex max-w-7xl gap-4 px-3 py-4 md:px-6">
<SideBar />
<main className="w-full space-y-3">
  <div className="flex flex-col gap-2 xs:flex-row xs:items-center xs:justify-between">
    <h1 className="text-base xs:text-lg font-semibold">Transações</h1>
    <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Filtrar..."
      className="w-full xs:w-56 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600" />
  </div>

  {/* Mobile (cards) */}
  <div className="md:hidden">
    <TransactionsListMobile data={filtered} />
  </div>

  {/* Desktop/Tablet (tabela) */}
  <div className="hidden md:block">
    <TransactionsTable data={filtered} />
  </div>
</main>

</div>
</div>
)
}