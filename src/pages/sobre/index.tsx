import { Link } from 'react-router-dom'

export function Sobre() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 mb-8">
      <div className="w-full min-w-xl max-w-2xl rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-3 text-4xl font-bold text-gray-800">
          Sobre o Projeto
        </h1>

        <p className="mb-4 text-lg text-gray-600">
          Esta aplicação foi desenvolvida para demonstrar conceitos de
          navegação utilizando React Router, componentes React e estilização
          com Tailwind CSS.
        </p>

        <p className="mb-6 text-gray-600">
          O objetivo é apresentar uma estrutura simples e organizada de uma
          aplicação React com múltiplas páginas, mantendo uma experiência de
          usuário agradável e uma interface moderna.
        </p>

        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <h2 className="mb-1 text-lg font-semibold text-gray-700">
            Tecnologias Utilizadas
          </h2>

          <ul className="list-inside list-disc space-y-1 text-gray-600">
            <li>React</li>
            <li>TypeScript</li>
            <li>React Router</li>
            <li>Tailwind CSS</li>
            <li>Vite</li>
          </ul>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            to="/"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors duration-300 hover:bg-blue-700"
          >
            Home
          </Link>

          <Link
            to="/contato"
            className="rounded-lg border border-blue-600 px-5 py-3 font-medium text-blue-600 transition-colors duration-300 hover:bg-blue-50"
          >
            Contato
          </Link>
        </div>
      </div>
    </div>
  )
}