import { useState } from 'react'
import { login } from '../lib/auth'


export default function Login() {
const [email, setEmail] = useState('cliente@banco.com')
const [password, setPassword] = useState('123')
const [error, setError] = useState('')


function handleSubmit(e) {
e.preventDefault()
const res = login({ email, password })
if (res.success) {
const from = (history.state && history.state.usr && history.state.usr.from && history.state.usr.from.pathname) || '/'
window.location.href = from
} else {
setError('Credenciais inválidas')
}
}


return (
<div className="grid min-h-screen place-items-center bg-gray-50 p-6">
<form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-2xl border bg-white p-6 shadow">
<div className="text-center">
<div className="mx-auto mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">B</div>
<h1 className="text-xl font-semibold">Acessar Banco.UI</h1>
<p className="text-sm text-gray-500">Use qualquer email e senha ≥ 3 chars</p>
</div>
<div>
<label className="mb-1 block text-sm text-gray-600">Email</label>
<input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" />
</div>
<div>
<label className="mb-1 block text-sm text-gray-600">Senha</label>
<input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" />
</div>
{error && <div className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div>}
<button className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">Entrar</button>
</form>
</div>
)
}