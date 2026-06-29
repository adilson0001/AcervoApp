import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

async function handleSubmit(e) {
  e.preventDefault();

  try {
    const resposta = await fetch("http://localhost:8080/usuario/cadastro", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        nome,
        email,
        senha,
      }),
    });

    const dados = await resposta.json();

    console.log(dados);

    if (resposta.ok) {
      alert("Usuário cadastrado com sucesso!");

      setNome("");
      setEmail("");
      setSenha("");
    } else {
      alert(dados.mensagem || "Erro ao cadastrar usuário.");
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
          CADASTRO
        </h1>

        {/* Nome */}
        <div className="mb-5">
          <label className="mb-2 block font-medium text-gray-700">
            Nome Completo
          </label>

          <input
            type="text"
            placeholder="Digite seu nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-slate-100 px-4 py-3 outline-none transition focus:border-sky-500"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block font-medium text-gray-700">Email</label>

          <input
            type="email"
            placeholder="usuario@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-slate-100 px-4 py-3 outline-none transition focus:border-sky-500"
            required
          />
        </div>

        {/* Senha */}
        <div className="mb-6">
          <label className="mb-2 block font-medium text-gray-700">Senha</label>

          <input
            type="password"
            placeholder="Crie uma senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-slate-100 px-4 py-3 outline-none transition focus:border-sky-500"
            required
          />
        </div>

        {/* Botão */}
        <button
          type="submit"
          className="w-full cursor-pointer rounded-md bg-sky-500 py-3 text-lg font-semibold text-white transition hover:bg-sky-600"
        >
          Criar Conta
        </button>

        {/* Voltar para Login */}
        <p className="mt-6 text-center text-gray-700">
          Já possui uma conta?{" "}
          <Link
            to="/login"
            className="font-medium text-sky-500 hover:underline"
          >
            Fazer Login.
          </Link>
        </p>
      </form>
    </div>
  );
}
