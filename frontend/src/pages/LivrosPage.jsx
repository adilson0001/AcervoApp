import { useState } from "react";
import CadastroLivroModal from "../components/CadastroLivroModal";

export default function LivrosPage() {
  const [modalAberto, setModalAberto] = useState(false);
  const [livros, setLivros] = useState([]);

  const cadastrarLivro = (novoLivro) => {
    setLivros([...livros, novoLivro]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      <aside className="w-64 bg-white shadow-lg p-6">
        <h1 className="text-2xl font-bold text-green-600 mb-8">
          Biblioteca
        </h1>

        <button className="w-full bg-green-600 text-white py-3 rounded-lg cursor-pointer">
          Cadastro
        </button>
      </aside>

      <main className="flex-1 p-10">

        <div className="bg-white shadow-lg rounded-2xl p-8">

          <button
            onClick={() => setModalAberto(true)}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold cursor-pointer"
          >
            Cadastrar Livro
          </button>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-700 mb-6">
              Livros cadastrados
            </h2>

            {livros.length === 0 ? (
              <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 h-64 flex items-center justify-center">
                <p className="text-gray-500 text-xl">
                  Nenhum livro cadastrado ainda!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {livros.map((livro, index) => (
                  <div
                    key={index}
                    className="bg-white border rounded-xl shadow p-5"
                  >
                    <h3 className="text-xl font-bold text-gray-800">
                      {livro.titulo}
                    </h3>

                    <p className="text-gray-600 mt-2">
                      {livro.descricao}
                    </p>

                    <div className="mt-4 text-sm text-gray-700">
                      <p>
                        <strong>Autor:</strong> {livro.autor}
                      </p>

                      <p>
                        <strong>Editora:</strong> {livro.editora}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </main>

      <CadastroLivroModal
        aberto={modalAberto}
        onClose={() => setModalAberto(false)}
        onCadastrar={cadastrarLivro}
      />

    </div>
  );
}