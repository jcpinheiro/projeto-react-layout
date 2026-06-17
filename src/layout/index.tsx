import { Outlet } from "react-router-dom";
import { Header } from "../components/header";

export function Layout() {
  return (
    <>
      <Header />

      <Outlet />

      <footer className="fixed bottom-0 left-0 w-full border-t border-slate-700 bg-slate-900 py-4">
        <p className="text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </footer>      
    </>
  )
}