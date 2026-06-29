import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);

async function handleSubmit(e) {
  e.preventDefault();

  try {
    const resposta = await fetch("http://localhost:8080/usuario/login", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        senha,
      }),
    });

    const dados = await resposta.json();

    console.log(dados);

    if (resposta.ok) {
      alert("Usuário logado com sucesso!");

  
      setEmail("");
      setSenha("");
    } else {
      alert(dados.mensagem || "Erro no login do usuário.");
    }
  } catch (erro) {
    console.error(erro);
    alert("Não foi possível conectar ao servidor.");
  }
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-600">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg bg-white p-8 shadow-md"
      >
        <h1 className="mb-8 text-center text-4xl font-bold tracking-wide text-slate-800">
          LOGIN
        </h1>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block font-medium text-gray-700">Email</label>

          <input
            type="email"
            placeholder="usuario@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-slate-100 px-4 py-3 outline-none transition focus:border-sky-500"
          />
        </div>

        {/* Senha */}
        <div className="mb-5">
          <label className="mb-2 block font-medium text-gray-700">Senha</label>

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-slate-100 px-4 py-3 outline-none transition focus:border-sky-500"
          />
        </div>

        {/* Lembrar e Esqueceu */}
        <div className="mb-6 flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input
              type="checkbox"
              checked={lembrar}
              onChange={(e) => setLembrar(e.target.checked)}
            />
            Remember me
          </label>

          <button type="button" className="text-sky-500 hover:underline">
            Esqueceu a Senha?
          </button>
        </div>

        {/* Botão */}
        <button
          type="submit"
          className="w-full rounded-md bg-sky-500 py-3 text-lg font-semibold text-white transition hover:bg-sky-600 cursor-pointer"
        >
          Entrar
        </button>

        {/* Cadastro */}
        <p className="mt-6 text-center text-gray-700">
          Não Tem Uma Conta?{" "}
          <Link
            to="/cadastro"
            className="font-medium text-sky-500 hover:underline"
          >
            Criar conta.
          </Link>
        </p>
      </form>
    </div>
  );
}
