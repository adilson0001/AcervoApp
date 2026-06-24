import  { useState } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importando o decodificador
import Login from './pages/Login';
import CadLivros from './pages/CadLivros';
import DashboardUsuario from './pages/DashboardUsuario';
import Cadastro from  './pages/Cadastro';

export default function App() {
  
  // FUNÇÃO AUXILIAR: Descobre o estado inicial antes do componente renderizar
  const obterEstadoInicial = () => {
    const tokenSalvo = localStorage.getItem('@Sistema:token');
    if (tokenSalvo && tokenSalvo !== "undefined") {
      try {
        const dadosDoToken = jwtDecode(tokenSalvo);
        return {
          usuario: dadosDoToken,
          tela: dadosDoToken.perfil === 'professor' ? 'cad_livros' : 'dashboard_usuario'
        };
      } catch {
        localStorage.removeItem('@Sistema:token');
      }
    }
    return { usuario: null, tela: 'login' };
  };

  // Executa a função auxiliar uma única vez na criação do componente
  const estadoInicial = obterEstadoInicial();

  // Os estados já nascem com o valor correto (sem precisar de useEffect para corrigir)
  const [telaAtiva, setTelaAtiva] = useState(estadoInicial.tela);
  const [usuario, setUsuario] = useState(estadoInicial.usuario);

  // Função chamada logo após o Login ter sucesso
 function lidarComLoginSucesso() {
    const token = localStorage.getItem('@Sistema:token');
    if (token) {
      const usuarioDecodificado = jwtDecode(token);
      setUsuario(usuarioDecodificado);

      if (usuarioDecodificado.perfil === 'professor') {
        setTelaAtiva('cad_livros');
      } else {
        // MUDE AQUI: Agora joga o aluno direto para a nova dashboard dele!
        setTelaAtiva('dashboard_usuario'); 
      }
    }
  }
  
  function lidarComDeslogar() {
    localStorage.removeItem('@Sistema:token');
    setUsuario(null);
    setTelaAtiva('login');
  }

  // Orquestração das telas por renderização condicional
if (telaAtiva === 'cad_livros' && usuario?.perfil === 'professor') {
    return <CadLivros aoDeslogar={lidarComDeslogar} />;
  }

  // NOVA CONDIÇÃO: Se a tela ativa for do usuário comum
  if (telaAtiva === 'dashboard_usuario' && usuario?.perfil === 'usuario') {
    return <DashboardUsuario aoDeslogar={lidarComDeslogar} />;
  }

  if (telaAtiva === 'cadastro') {
    return <Cadastro aoMudarDeTela={setTelaAtiva} />;
  }

  // Caso caia em algum estado inválido ou token expire, volta pro Login por segurança
  return <Login aoMudarDeTela={setTelaAtiva} aoLogarComSucesso={lidarComLoginSucesso} />;
}