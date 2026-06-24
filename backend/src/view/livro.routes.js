const express = require("express");
const router = express.Router();
const controller = require("../controller/livro.controller");
const auth = require("../middlewares/auth");
const auth_prof = require("../middlewares/auth.prof");

// rota para cadastro de livros
router.post("/",  controller.cadastrar);

// rota para ver todos os livros
router.get("/", controller.ver_todos);

// rota para filtrar um livro por nome
router.get("/:nome",   controller.ver_nome);

// rota para atualizar descrição de um livro
router.patch("/:nome",  controller.atualizar);

// rota para deletar um livro por id
router.delete("/:nome", controller.deletar);

module.exports = router;
