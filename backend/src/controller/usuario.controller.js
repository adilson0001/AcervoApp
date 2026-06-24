const { eq, and } = require("drizzle-orm");
const db = require("../model/db");
const { tabela_usuario } = require("../model/schemas");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const auth = require("../middlewares/auth")

exports.cadastrar = async function (req, res) {
  try {
    const { nome, email, senha, perfil } = req.body;

    if (
      !nome ||
      nome === "" ||
      !email ||
      email === "" ||
      !senha ||
      senha === "" ||
      !perfil ||
      perfil === ""
    ) {
      return res.status(400).json({ error: "credenciais inváidas!" });
    }


    // verifica se o email já ta cadastrado
    const usuario = await db
      .select()
      .from(tabela_usuario)
      .where(eq(tabela_usuario.email, email));

    if (usuario.length > 0) {
      return res.status(400).json({
        message: "Email já cadastrado!",
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    
    const nv_usuario = await db
      .insert(tabela_usuario)
      .values({
        nome: nome,
        email: email,
        senha: senhaHash,
        perfil: perfil,
      })
      .returning();

    res.status(201).json({ message: "usuario cadastrado!", user: nv_usuario });
  } catch (error) {
    console.error(" \n===ERRO AO CADASTRAR USUARIO===\n");
    console.error(error.message);
    console.error(error);
    res.status(500).json({ message: "Erro ao cadastrar usuario!" });
  }
};

exports.listar = async function (req, res) {
  const usuarios = await db.select().from(tabela_usuario);
  res.status(200).json(usuarios);
};

exports.filtrar = async function (req, res) {
  const id = req.params.id;
  const usuario = await db
    .select()
    .from(tabela_usuario)
    .where(eq(tabela_usuario.id, id));
  res.status(200).json(usuario);
};

exports.atualizar = async function (req, res) {
  try {
    const { id } = req.params;

    const { nome, email, perfil, senha } = req.body;

    const dadosAtualizacao = {};

    if (nome) {
      dadosAtualizacao.nome = nome;
    }
    if (senha) {
      const senhaHash = await bcrypt.hash(senha, 10);

      dadosAtualizacao.senha = senhaHash;
    }

    if (email) {
      dadosAtualizacao.email = email;
    }

    if (perfil) {
      dadosAtualizacao.perfil = perfil;
    }

    const usuario = await db
      .update(tabela_usuario)
      .set(dadosAtualizacao)
      .where(eq(tabela_usuario.id, id))
      .returning();

    return res.status(200).json({
      message: "credenciais do usuario atualizadas!",
      usuario: usuario,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro ao atualizar usuário",
    });
  }
};

exports.deletar = async function (req, res) {
  const id = req.params.id;

  const verif_uruario = await db
    .select()
    .from(tabela_usuario)
    .where(eq(tabela_usuario.id, id));
  if (verif_uruario.length === 0) {
    res.status(400).json({ message: "usuario não encontrado!" });
  }

  const usuario_del = await db
    .delete(tabela_usuario)
    .where(eq(tabela_usuario.id, id))
    .returning();
  res.status(200).json({ message: "usuario deletado!", usuario: usuario_del });
};


// Login
exports.login = async function (req, res) {
  const { email, senha } = req.body;

  if (!email || email === "" || !senha || senha === "") {
    return res.status(400).json({
      message: "credenciais invalidas!",
    });
  }

  const usuario = await db
    .select()
    .from(tabela_usuario)
    .where(eq(tabela_usuario.email, email));

  if (usuario.length === 0) {
    return res.status(400).json({
      message: "Conta não encontrada",
    });
  }

  const senhaValida = await bcrypt.compare(senha, usuario[0].senha);

  if (senhaValida) {
    const token = jwt.sign(
      {
        id: usuario[0].id,
        email: usuario[0].email,
        perfil: usuario[0].perfil,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "5m",
      },
    );

    return res.status(200).json({
      message: "Login realizado!",
      token: token,
    });
  }
  
  res.status(400).json({ message: "usuario não encontrado!" });
};


