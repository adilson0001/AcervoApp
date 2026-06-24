import  { useState } from 'react';

export default function Cadastro({ aoMudarDeTela }) {
  // 1. Criando os estados para capturar o que o usuário digita
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState('usuario');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  async function controlarSubmit(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');

    // Validação básica no front antes de gastar rede
    if (!nome || !email || !senha) {
      setErro('Preencha todos os campos!');
      return;
    }
     
    try {
      // 2. Fazendo a requisição HTTP POST para o seu back-end
      // Certifique-se de que a porta do seu back-end é a mesma (ex: http://localhost:3000)
      const resposta = await fetch('http://localhost:8080/usuario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome,
          email,
          senha,
          perfil,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        // Pega a mensagem de erro que você tratou no back-end
        throw new Error(dados.message || dados.error || 'Erro ao cadastrar');
      }

      setSucesso('Usuário cadastrado com sucesso! Redirecionando...');
      
      // Limpa os campos
      setNome('');
      setEmail('');
      setSenha('');
      setPerfil('');

      // Joga ele para o login após 2 segundos
      setTimeout(() => aoMudarDeTela('login'), 2000);

    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Criar Conta</h2>
          <p className="text-sm text-gray-500 mt-2">Cadastre-se para começar a usar o sistema</p>
        </div>

        {/* Feedbacks Visuais para o Usuário */}
        {erro && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">{erro}</div>}
        {sucesso && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-medium">{sucesso}</div>}

        <form className="space-y-4" onSubmit={controlarSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
            <input 
              type="text" 
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="João Silva"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input 
              type="password" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Conta</label>
            <select
              value={perfil}
              onChange={(e) => setPerfil(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition appearance-none cursor-pointer"
            >
              <option value="usuario">Aluno / Usuário Padrão</option>
              <option value="professor">Professor / Instrutor</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Registrar Conta
          </button>
        </form>

        <p className="text-sm text-center text-gray-600">
          Já possui uma conta?{' '}
          <button 
            onClick={() => aoMudarDeTela('login')} 
            className="text-blue-600 font-medium hover:underline focus:outline-none"
          >
            Faça Login
          </button>
        </p>

      </div>
    </div>
  );
}