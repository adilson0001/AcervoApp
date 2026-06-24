import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importação necessária para ler o ID do aluno

export default function DashboardUsuario({ aoDeslogar }) {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function buscarLivros() {
      try {
        const resposta = await fetch('http://localhost:8080/livro');
        const dados = await resposta.json();
        if (resposta.ok) setLivros(Array.isArray(dados) ? dados : []);
      } catch (erro) {
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    }
    buscarLivros();
  }, []);

  // Nova Feature: Aluno excluindo a própria conta
  async function controlarAutodeletarConta() {
    if (!confirm("🚨 ATENÇÃO: Você tem certeza que deseja excluir permanentemente sua conta? Esta ação não pode ser desfeita.")) return;

    const token = localStorage.getItem('@Sistema:token');
    if (!token) return;

    try {
      // Decodificamos o token para descobrir qual é o ID deste aluno logado
      const dadosDoToken = jwtDecode(token);
      const idDoAluno = dadosDoToken.id;

      const resposta = await fetch(`http://localhost:8080/usuario/${idDoAluno}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (resposta.ok) {
        alert("Sua conta foi excluída com sucesso.");
        aoDeslogar(); // Desloga o usuário e limpa o localStorage limpando a tela
      } else {
        const dados = await resposta.json();
        alert(dados.message || "Erro ao excluir conta");
      }
    } catch (erro) {
      console.error(erro);
      alert("Erro de conexão ao tentar deletar conta.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar do Aluno */}
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-emerald-600">Biblioteca Digital</span>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded">Aluno</span>
        </div>
        <div className="flex items-center space-x-3">
          {/* Botão de Auto-exclusão */}
          <button 
            onClick={controlarAutodeletarConta}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 text-xs font-medium px-3 py-2 rounded-lg transition"
          >
            Excluir Minha Conta
          </button>
          <button 
            onClick={aoDeslogar}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition"
          >
            Sair
          </button>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="max-w-6xl mx-auto p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Livros Disponíveis</h1>
          <p className="text-sm text-gray-500 mt-1">Explore os títulos cadastrados pelos seus professores</p>
        </header>

        {carregando ? (
          <div className="text-center py-12 text-gray-500 font-medium">Carregando acervo...</div>
        ) : livros.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center shadow-sm">
            <p className="text-gray-500 text-lg">Nenhum livro disponível no momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {livros.map((livro) => (
              <div key={livro.id} className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col justify-between">
                <div>
                  <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {livro.editora || 'Geral'}
                  </span>
                  <h3 className="font-bold text-xl text-gray-800 mt-3 mb-1 line-clamp-1">{livro.titulo}</h3>
                  <p className="text-sm text-gray-600 font-medium mb-3">Autor: <span className="text-gray-800">{livro.autor}</span></p>
                  <p className="text-sm text-gray-500 line-clamp-4 leading-relaxed bg-gray-50 p-3 rounded-lg">
                    {livro.descricao || 'Este livro não possui uma descrição cadastrada.'}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">ID: #{livro.id}</span>
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition">
                    Solicitar Empréstimo
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}