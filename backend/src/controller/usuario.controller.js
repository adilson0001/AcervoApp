const { eq, and } = require("drizzle-orm");
const db = require("../model/db");
const { tabela_usuario } = require("../model/schemas");

// cadastra um usuario
exports.cadastrar = async function (req, res) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || nome === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um titulo!" });
    }
    if (!email || email === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um autor!" });
    }
    if (!senha || senha === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um editora!" });
    }

    const nv_usuario = await db
      .insert(tabela_usuario)
      .values({
        nome: nome,
        email: email,
        senha: senha,
      })
      .returning();

    res.status(201).json({ message: "usuario cadastrado!" });
  } catch (error) {
    console.error(error.message);
  }
};

exports.login = async function (req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || email === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um autor!" });
    }
    if (!senha || senha === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um editora!" });
    }

    const verificacao = await db
      .select()
      .from(tabela_usuario)
      .where(
        and(eq(tabela_usuario.email, email), eq(tabela_usuario.senha, senha)),
      );

      if(verificacao.length==0){
        return res.status(400).json({message:"erro, credenciais invalidas!"})
      }

      res.status(200).json({message:"Login realizado com sucesso!"})
  } catch (error) {
    console.error(error.message);
    
  }
};
