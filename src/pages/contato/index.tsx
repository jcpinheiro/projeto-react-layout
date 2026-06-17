
import { Link } from 'react-router-dom'

export function Contato() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">
          Página de Contato
        </h1>

        <p className="mb-6 text-gray-600">
          Entre em contato conosco através dos canais abaixo.
        </p>

        <div className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h2 className="mb-2 text-lg font-semibold text-gray-700">
            Informações de Contato
          </h2>

          <p className="text-gray-600">
            📞 <span className="font-medium">(98) 99887-1234</span>
          </p>

          <p className="mt-2 text-gray-600">
            ✉️ <span className="font-medium">contato@empresa.com</span>
          </p>
        </div>

        <div className="flex gap-4">
          <Link
            to="/"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors duration-300 hover:bg-blue-700"
          >
            Home
          </Link>

          <Link
            to="/sobre"
            className="rounded-lg border border-blue-600 px-5 py-3 font-medium text-blue-600 transition-colors duration-300 hover:bg-blue-50"
          >
            Sobre
          </Link>
        </div>
      </div>
    </div>
  )
}