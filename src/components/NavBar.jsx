import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'   // <--- aqui importa useEffect
import { logout } from '../lib/auth'

export default function NavBar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  // trava/destrava scroll do body quando o drawer está aberto
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [open])

  

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-2 py-2 xs:px-3 md:px-6">
        <div className="flex items-center gap-2">
          <button onClick={()=>setOpen(true)} className="mr-1 rounded-md p-2 hover:bg-gray-100 md:hidden" aria-label="Abrir menu">
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
          </button>
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white">B</span>
            <span className="hidden xs:inline">Banco.UI</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-3 text-sm md:flex">
          <Link className={navClass(location.pathname === '/')} to="/">Dashboard</Link>
          <Link className={navClass(location.pathname === '/transacoes')} to="/transacoes">Transações</Link>
          <Link className={navClass(location.pathname === '/config')} to="/config">Config</Link>
          <button onClick={()=>{ logout(); window.location.href='/login' }} className="rounded-md bg-gray-100 px-3 py-1.5 text-gray-700 hover:bg-gray-200">Sair</button>
        </nav>
      </div>

      {/* Drawer mobile */}
{/* Drawer mobile */}
{open && (
  <>
    {/* Overlay neutro (sem barra preta) */}
    <div
      className="fixed inset-0 z-[60] bg-transparent md:bg-black/30"
      onClick={() => setOpen(false)}
    />

    {/* Drawer sólido */}
    <aside className="fixed inset-y-0 left-0 z-[70] w-full xs:w-[88%] sm:w-[80%] max-w-[320px] bg-white border-r shadow-2xl">
      <div className="flex items-center justify-between border-b px-3 py-3">
        <span className="font-semibold">Menu</span>
        <button onClick={()=>setOpen(false)} className="rounded p-2 hover:bg-gray-100" aria-label="Fechar">
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
        </button>
      </div>
      <div className="p-2 space-y-1">
        <Link onClick={()=>setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-gray-100" to="/">Dashboard</Link>
        <Link onClick={()=>setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-gray-100" to="/transacoes">Transações</Link>
        <Link onClick={()=>setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-gray-100" to="/config">Config</Link>
        <button onClick={()=>{ logout(); window.location.href='/login' }} className="mt-2 w-full rounded-md bg-gray-100 px-3 py-2 text-left text-sm hover:bg-gray-200">Sair</button>
      </div>
    </aside>
  </>
)}



    </header>
  )
}
function navClass(active) {
  return `rounded-md px-3 py-1.5 hover:bg-gray-100 ${active ? 'bg-gray-100 font-medium' : 'text-gray-700'}`
}
