// Gera transações de exemplo e métricas simples
const categories = ['Alimentação', 'Transporte', 'Lazer', 'Contas', 'Investimentos']


function rand(min, max) {
return Math.floor(Math.random() * (max - min + 1)) + min
}


function pick(arr) { return arr[rand(0, arr.length - 1)] }


export function generateTransactions(count = 40) {
const out = []
let baseDate = new Date()
for (let i = 0; i < count; i++) {
const amount = Number((Math.random() * 800 - 300).toFixed(2)) // débitos e créditos
baseDate = new Date(baseDate.getTime() - rand(8, 72) * 60 * 60 * 1000)
out.push({
id: crypto.randomUUID(),
date: baseDate.toISOString(),
description: amount >= 0 ? 'Crédito' : 'Débito',
category: pick(categories),
amount,
})
}
// mais recentes primeiro
return out.sort((a, b) => new Date(b.date) - new Date(a.date))
}


export function aggregateByCategory(transactions) {
const map = {}
for (const t of transactions) {
const key = t.category
map[key] = (map[key] || 0) + t.amount
}
return Object.entries(map).map(([name, value]) => ({ name, value: Math.abs(Number(value.toFixed(2))) }))
}


export function balanceOverTime(transactions, startBalance = 3500) {
// retorna pontos cumulativos (data, saldo)
const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
let balance = startBalance
const points = []
for (const t of sorted) {
balance += t.amount
points.push({ date: new Date(t.date).toLocaleDateString('pt-BR'), saldo: Number(balance.toFixed(2)) })
}
return points
}