import NavBar from "../components/NavBar.jsx";
import SideBar from "../components/SideBar.jsx";
import StatCard from "../components/StatCard.jsx";
import { generateTransactions, aggregateByCategory, balanceOverTime } from "../lib/data.js";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Dashboard() {
  const transactions = generateTransactions(60);
  const total = transactions.reduce((acc, t) => acc + t.amount, 0);
  const credits = transactions.filter(t => t.amount >= 0).reduce((a, t) => a + t.amount, 0);
  const debits = transactions.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0);
  const byCat = aggregateByCategory(transactions);
  const series = balanceOverTime(transactions);

  return (
    <div className="min-h-screen overflow-x-hidden">

      <NavBar />
      <div className="mx-auto flex max-w-7xl gap-3 px-2 py-3 xs:px-3 md:px-6">
        <SideBar />
        <main className="w-full space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Saldo Var. (mock)" value={`R$ ${total.toFixed(2)}`} subtitle="Soma das transações" />
            <StatCard title="Créditos" value={`R$ ${credits.toFixed(2)}`} />
            <StatCard title="Débitos" value={`R$ ${Math.abs(debits).toFixed(2)}`} />
            <StatCard title="Qtd. Transações" value={transactions.length} />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border bg-white p-4 shadow-sm lg:col-span-2">
              <div className="mb-2 text-sm font-medium text-gray-600">Saldo ao longo do tempo</div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={series} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" hide className="hidden sm:block" />
                    <YAxis />
                    <Tooltip formatter={(v) => `R$ ${Number(v).toFixed(2)}`} />
                    <Line type="monotone" dataKey="saldo" stroke="#2563eb" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="mb-2 text-sm font-medium text-gray-600">Gastos por categoria</div>
              <div className="h-56 sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={byCat} dataKey="value" nameKey="name" outerRadius={70} className="sm:outerRadius-90">
                      {byCat.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip formatter={(v) => `R$ ${Number(v).toFixed(2)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
