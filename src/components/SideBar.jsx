import { Link, useLocation } from 'react-router-dom'


export default function SideBar() {
const { pathname } = useLocation()
const item = (to, label) => (
<Link to={to} className={`block rounded-md px-3 py-2 text-sm hover:bg-gray-100 ${pathname===to?'bg-gray-100 font-medium':''}`}>{label}</Link>
)
return (
<aside className="hidden w-56 shrink-0 border-r bg-white p-3 md:block">
<div className="mb-2 text-xs font-semibold text-gray-400 uppercase">Navegação</div>
{item('/', 'Dashboard')}
{item('/transacoes', 'Transações')}
{item('/config', 'Configurações')}
</aside>
)
}