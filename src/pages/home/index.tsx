import { Link } from "react-router-dom"
import { Header } from "../../components/header"

export function Home() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">
          Bem-vindo à Home Page!
        </h1>

        <p className="mb-8 text-lg text-gray-600">
          Esta é a nossa primeira página demonstrando navegação com React Router.
        </p>

        <div className="flex gap-4">
          <Link
            to="/sobre"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Página Sobre
          </Link>

          <Link
            to="/contato"
            className="rounded-lg border border-blue-600 px-5 py-3 font-medium text-blue-600 transition hover:bg-blue-50"
          >
            Contatos
          </Link>
        </div>
      </div>
    </div>
  )
}