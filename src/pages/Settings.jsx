import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'


export default function Settings() {
return (
<div className="min-h-screen overflow-x-hidden">

<NavBar />
<div className="mx-auto flex max-w-7xl gap-4 px-3 py-4 md:px-6">
<SideBar />
<main className="w-full space-y-4">
<h1 className="text-lg font-semibold">Configurações</h1>
<div className="rounded-xl border bg-white p-4">
<div className="text-sm text-gray-600">Apenas placeholder para futuros toggles.</div>
<div className="mt-3 grid gap-3 sm:grid-cols-2">
<label className="flex items-center gap-2 text-sm">
<input type="checkbox" className="h-4 w-4" defaultChecked />
Notificações por email
</label>
<label className="flex items-center gap-2 text-sm">
<input type="checkbox" className="h-4 w-4" />
2FA (em breve)
</label>
</div>
</div>
</main>
</div>
</div>
)
}