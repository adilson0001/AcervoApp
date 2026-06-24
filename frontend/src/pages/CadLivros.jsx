import  { useState, useEffect } from 'react';

export default function CadLivros({ aoDeslogar }) {
  // Controle de Abas do Painel
  const [abaAtiva, setAbaAtiva] = useState('livros');

  // Estados de Livros
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [autor, setAutor] = useState('');
  const [editora, setEditora] = useState('');
  const [livros, setLivros] = useState([]);

  // NOVO: Estados para o Menu de Empréstimo (Modal)
  const [modalAberto, setModalAberto] = useState(false);
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [idUsuarioEmprestimo, setIdUsuarioEmprestimo] = useState('');
  const [statusEmprestimo, setStatusEmprestimo] = useState('Emprestado');

  // Estados de Usuários
  const [usuarios, setUsuarios] = useState([]);
  const [filtroId, setFiltroId] = useState('');
  const [editandoUsuario, setEditandoUsuario] = useState(null);
  
  // Estados de formulário de edição de usuário
  const [editNome, setEditNome] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPerfil, setEditPerfil] = useState('');

  // Feedbacks
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const token = localStorage.getItem('@Sistema:token');

  useEffect(() => {
    buscarLivros();
    buscarUsuarios();
  }, []);

  // --- FUNÇÕES DE LIVROS ---
  async function buscarLivros() {
    try {
      const resposta = await fetch('http://localhost:8080/livro');
      const dados = await resposta.json();
      if (resposta.ok) setLivros(Array.isArray(dados) ? dados : []);
    } catch (err) {
      console.error(err);
    }
  }

  async function controlarCadastroLivro(e) {
    e.preventDefault();
    setErro(''); setSucesso('');
    if (!titulo || !autor || !editora) {
      setErro('Título, Autor e Editora são obrigatórios!');
      return;
    }
    try {
      const resposta = await fetch('http://localhost:8080/livro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ titulo, descricao, autor, editora }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.error || 'Erro ao cadastrar livro');
      setSucesso('Livro cadastrado com sucesso!');
      setTitulo(''); setDescricao(''); setAutor(''); setEditora('');
      buscarLivros();
    } catch (err) {
      setErro(err.message);
    }
  }

  // NOVO: Função para abrir o menu de empréstimo
  function abrirMenuEmprestimo(livro) {
    setLivroSelecionado(livro);
    setIdUsuarioEmprestimo('');
    setStatusEmprestimo('Emprestado');
    setModalAberto(true);
  }

  // NOVO: Função para enviar os dados de empréstimo para o Back-end
 // --- FUNÇÃO DE EMPRÉSTIMO CORRIGIDA ---
  async function controlarEmprestimo(e) {
    e.preventDefault();
    setErro(''); setSucesso('');

    if (!idUsuarioEmprestimo || !statusEmprestimo) {
      setErro('Todos os campos do empréstimo são obrigatórios!');
      setModalAberto(false);
      return;
    }

    try {
      // 1. Convertemos o ID digitado para Inteiro (Base 10) para o Drizzle aceitar
      const idUserNumerico = idUsuarioEmprestimo;
      
      if (isNaN(idUserNumerico)) {
        throw new Error('O ID do Usuário precisa ser um número válido.');
      }

      const resposta = await fetch(`http://localhost:8080/livro/${livroSelecionado.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        // Enviando id_User como Número para bater com o tipo da tabela do banco
        body: JSON.stringify({
          status: statusEmprestimo,
          titulo: livroSelecionado.titulo,
          id_User: idUserNumerico 
        })
      });

      const dados = await resposta.json();

      // DEBUG: Caso ainda dê erro, poderemos ver o que o back-end respondeu no console
      console.log("Resposta do Back-end:", dados);

      if (!resposta.ok) {
        // Captura a mensagem retornada pelo seu back (ex: "Erro, status invalido!")
        throw new Error(dados.message || 'Erro ao processar empréstimo');
      }

      setSucesso(`Livro "${livroSelecionado.titulo}" emprestado com sucesso!`);
      setModalAberto(false);
      buscarLivros(); 
    } catch (err) {
      setModalAberto(false);
      setErro(err.message);
      console.error("Erro na requisição:", err);
    }
  }

  // --- FUNÇÕES DE USUÁRIOS ---
  async function buscarUsuarios() {
    try {
      const resposta = await fetch('http://localhost:8080/usuario', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const dados = await resposta.json();
      if (resposta.ok) setUsuarios(dados);
    } catch (err) {
      console.error(err);
    }
  }

  async function filtrarUsuarioPorId(e) {
    e.preventDefault();
    if (!filtroId) {
      buscarUsuarios();
      return;
    }
    try {
      const resposta = await fetch(`http://localhost:8080/usuario/${filtroId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const dados = await resposta.json();
      if (resposta.ok) {
        setUsuarios(Array.isArray(dados) ? dados : [dados]);
      } else {
        setUsuarios([]);
      }
    } catch (err) {
      console.error(err);
    }
  }

  function iniciarEdicao(u) {
    setEditandoUsuario(u.id);
    setEditNome(u.nome);
    setEditEmail(u.email);
    setEditPerfil(u.perfil);
  }

  async function salvarEdicaoUsuario(id) {
    setErro(''); setSucesso('');
    try {
      const resposta = await fetch(`http://localhost:8080/usuario/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ nome: editNome, email: editEmail, perfil: editPerfil })
      });
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.error || 'Erro ao atualizar');
      setSucesso('Usuário atualizado com sucesso!');
      setEditandoUsuario(null);
      buscarUsuarios();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function deletarUsuario(id) {
    if (!confirm("Tem certeza que deseja deletar este usuário?")) return;
    setErro(''); setSucesso('');
    try {
      const resposta = await fetch(`http://localhost:8080/usuario/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.message || 'Erro ao deletar');
      setSucesso('Usuário removido com sucesso!');
      buscarUsuarios();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <h1 className="text-xl font-bold text-blue-600">Painel Admin (Professor)</h1>
          <div className="space-x-2">
            <button 
              onClick={() => { setAbaAtiva('livros'); setErro(''); setSucesso(''); }}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${abaAtiva === 'livros' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Acervo de Livros
            </button>
            <button 
              onClick={() => { setAbaAtiva('usuarios'); setErro(''); setSucesso(''); }}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${abaAtiva === 'usuarios' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              Gerenciar Usuários
            </button>
          </div>
        </div>
        <button onClick={aoDeslogar} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          Sair
        </button>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        {erro && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4">{erro}</div>}
        {sucesso && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm mb-4">{sucesso}</div>}

        {/* ABA 1: GERENCIAR LIVROS */}
        {abaAtiva === 'livros' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md h-fit">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Cadastrar Novo Livro</h2>
              <form className="space-y-4" onSubmit={controlarCadastroLivro}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
                  <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex: Código Limpo" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Autor *</label>
                  <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} placeholder="Ex: Robert C. Martin" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Editora *</label>
                  <input type="text" value={editora} onChange={(e) => setEditora(e.target.value)} placeholder="Ex: Alta Books" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                  <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Resumo..." rows="3" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">Adicionar Livro</button>
              </form>
            </div>

            <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Acervo de Livros Cadastrados</h2>
              {livros.length === 0 ? (
                <p className="text-gray-500 text-sm">Nenhum livro cadastrado.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {livros.map((livro) => (
                    <div key={livro.id} className="border border-gray-200 p-4 rounded-lg bg-gray-50 flex flex-col justify-between shadow-sm">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{livro.titulo}</h3>
                        <p className="text-sm text-gray-600 font-medium">Autor: {livro.autor}</p>
                        <p className="text-xs text-gray-400 mb-2">Editora: {livro.editora}</p>
                        <p className="text-sm text-gray-500 line-clamp-3 mb-4">{livro.descricao || 'Sem descrição.'}</p>
                      </div>
                      
                      {/* NOVO: Botão de Emprestar no Card */}
                      <button
                        onClick={() => abrirMenuEmprestimo(livro)}
                        className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg transition shadow-sm"
                      >
                        🤝 Emprestar Livro
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ABA 2: GERENCIAR USUÁRIOS */}
        {abaAtiva === 'usuarios' && (
          <div className="bg-white p-6 rounded-xl shadow-md">
            <form onSubmit={filtrarUsuarioPorId} className="flex gap-4 mb-6 max-w-md">
              <input type="number" placeholder="Filtrar por ID de usuário..." value={filtroId} onChange={(e) => setFiltroId(e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
              <button type="submit" className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg font-medium transition">Filtrar / Listar Todos</button>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-gray-700 text-sm font-semibold">
                    <th className="p-3">ID</th>
                    <th className="p-3">Nome</th>
                    <th className="p-3">E-mail</th>
                    <th className="p-3">Perfil</th>
                    <th className="p-3 text-center">Ações</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-gray-600 divide-y divide-gray-100">
                  {usuarios.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-4 text-center text-gray-400">Nenhum usuário encontrado.</td>
                    </tr>
                  ) : (
                    usuarios.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50">
                        <td className="p-3 font-mono font-bold text-gray-400">#{u.id}</td>
                        <td className="p-3">{editandoUsuario === u.id ? <input type="text" value={editNome} onChange={(e) => setEditNome(e.target.value)} className="border px-2 py-1 rounded w-full" /> : u.nome}</td>
                        <td className="p-3">{editandoUsuario === u.id ? <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="border px-2 py-1 rounded w-full" /> : u.email}</td>
                        <td className="p-3">
                          {editandoUsuario === u.id ? (
                            <select value={editPerfil} onChange={(e) => setEditPerfil(e.target.value)} className="border px-2 py-1 rounded bg-white">
                              <option value="usuario">usuario</option>
                              <option value="professor">professor</option>
                            </select>
                          ) : (
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${u.perfil === 'professor' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'}`}>
                              {u.perfil}
                            </span>
                          )}
                        </td>
                        <td className="p-3 flex justify-center space-x-2">
                          {editandoUsuario === u.id ? (
                            <>
                              <button onClick={() => salvarEdicaoUsuario(u.id)} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs font-semibold">Salvar</button>
                              <button onClick={() => setEditandoUsuario(null)} className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded text-xs font-semibold">Cancelar</button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => iniciarEdicao(u)} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded text-xs font-semibold">Editar</button>
                              <button onClick={() => deletarUsuario(u.id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-semibold">Deletar</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* NOVO: MENU FLUTUANTE DE EMPRÉSTIMO (MODAL RENDERIZADO CONDICIONALMENTE) */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="border-b pb-2">
              <h3 className="text-xl font-bold text-gray-800">Registrar Empréstimo</h3>
              <p className="text-xs text-gray-500 mt-1">Livro: <span className="font-semibold text-gray-700">{livroSelecionado?.titulo}</span></p>
            </div>

            <form onSubmit={controlarEmprestimo} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ID do Usuário / Aluno *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: 4" 
                  value={idUsuarioEmprestimo}
                  onChange={(e) => setIdUsuarioEmprestimo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status do Livro *</label>
                <select 
                  value={statusEmprestimo}
                  onChange={(e) => setStatusEmprestimo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Emprestado">Emprestado</option>
                  <option value="Reservado">Reservado</option>
                  <option value="Indisponivel">Indisponível</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button 
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-lg text-sm transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition shadow"
                >
                  Confirmar Empréstimo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}