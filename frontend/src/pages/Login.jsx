import { useState } from 'react';

export default function Login({ aoMudarDeTela,aoLogarComSucesso }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  async function controlarLogin(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');

    if (!email || !senha) {
      setErro('Por favor, preencha todos os campos.');
      return;
    }

    try {
      // Faz o hit na rota de login que você estruturou no back
      const resposta = await fetch('http://localhost:8080/usuario/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || 'Erro ao realizar login');
      }

      setSucesso('Login autorizado! Entrando...');
      
      // 3. VISÃO SÊNIOR: Salvando o Token JWT
      // Seu back devolve { message, token }. Precisamos guardar esse token para requisições futuras protegidas.
      localStorage.setItem('@Sistema:token', dados.token);
      
      console.log('Token armazenado com sucesso:', dados.token);
      aoLogarComSucesso();
      // Aqui no futuro você jogaria o usuário para a Dashboard do sistema

    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Bem-vindo de volta</h2>
          <p className="text-sm text-gray-500 mt-2">Insira suas credenciais para acessar a conta</p>
        </div>

        {erro && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">{erro}</div>}
        {sucesso && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-medium">{sucesso}</div>}

        <form className="space-y-4" onSubmit={controlarLogin}>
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
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Entrar
          </button>
        </form>

        <p className="text-sm text-center text-gray-600">
          Não tem uma conta?{' '}
          <button 
            onClick={() => aoMudarDeTela('cadastro')} 
            className="text-blue-600 font-medium hover:underline focus:outline-none"
          >
            Cadastre-se
          </button>
        </p>

      </div>
    </div>
  );
}