const { eq, and } = require("drizzle-orm");
const db = require("../model/db");
const { tabela_livro } = require("../model/schemas");

// cadastra um livro
exports.cadastrar = async function (req, res) {
  try {
    const { titulo, descricao, autor, editora } = req.body;

    // verifica se algum campo obrigatorio esta vazio
    if (!titulo || titulo === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um titulo!" });
    }
    if (!autor || autor === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um autor!" });
    }

    if (!editora || editora === "") {
      return res
        .status(400)
        .json({ error: "Voce enviou um livro sem um editora!" });
    }

    // verifica se o livro já existe
    const verificacao = await db.select().from(tabela_livro).where(eq(tabela_livro.titulo,titulo))

    if(verificacao.length>0){
        res.status(400).json({error: "livro já cadastrado!"})
    }

    // cadastro do livro
    const nv_livro = await db.insert(tabela_livro).values({
      titulo:titulo,
      descricao:descricao,
      autor:autor,
      editora:editora,
    }).returning();

    res.status(201).json(nv_livro);    


  } catch (error) {
    console.log("=====ERRO AO CADASTRAR LIVRO=====");
    console.error(error);
    console.error(error.message);
    res.status(500).json({ message: "Erro ao cadastrar o livro!" });
  }
};

// retorna todos os livros cadastrados
exports.ver_todos = async function (req, res) {
  try {
      const livros = await db.select().from(tabela_livro);

  if (livros.length == 0) {
    res.status(200).json({ message: "Nenhum livro cadastrado ainda!" });
  }

  return res.status(200).json(livros);
  } catch (error) {
    console.log("=====ERRO AO LISTAR LIVROS=====");
    console.error(error);
    console.error(error.message);
    res.status(500).json({ message: "Erro ao listar os livros!" });
  }

};

// retorna um livro por id
exports.ver_nome = async function (req, res) {

  try {
    const titulo_procurado = req.params.id;
  const livroProcurado = await db
    .select()
    .from(tabela_livro)
    .where(eq(tabela_livro.titulo, titulo_procurado));

  if (!livroProcurado) {
    return res.status(404).json({ error: "O livro não existe!" });
  }
  return res.status(200).json(livroProcurado);
  } catch (error) {
    console.log("=====ERRO AO FILTRAR LIVRO=====");
    console.error(error);
    console.error(error.message);
    res.status(500).json({ message: "Erro ao filtrar livro!" });
  }
  
};

// atualizar livro
exports.atualizar = async function (req, res) {
  const titulo_procurado = req.params.nome;
  const { status, descricao, autor, editora } = req.body;

  if (!id || id == "") {
    return res.status(404).json({ message: "Erro, id invalido!" });
  }

  if (!titulo || titulo == "") {
    return res.status(404).json({ message: "Erro, titulo invalido!" });
  }

  if (!id_User || id_User == "") {
    return res.status(404).json({ message: "Erro, id invalido!" });
  }

  if (status == "") {
    return res.status(404).json({ message: "Erro, status invalido!" });
  }

  const emprestimo = await db
    .update(tabela_livro)
    .set({ status: status })
    .where(eq(tabela_livro.id, id))
    .returning();

    

 if(emprestimo.length>0){
   return res.status(200).json({
    message: "Livro emprestado! para o usuario:",
    user: nova_descricao,
  });
 }
 
};

// deleta um livro por id
exports.deletar = async function (req, res) {
  const id = req.params.id;
  const livro = await db
    .delete(tabela_livro)
    .where(eq(tabela_livro.id, id))
    .returning();

  if (!livro) {
    return res.status(404).json({ error: "Livro não encontrado!" });
  }

  return res
    .status(200)
    .json({ mensage: "Livro Deletado com Sucesso!", livro: livro });
};
