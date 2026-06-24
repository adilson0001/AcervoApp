const express = require("express");
const router = express.Router();
const controller = require("../controller/livro.controller");
const auth = require("../middlewares/auth");
const auth_prof = require("../middlewares/auth.prof");

// rota para cadastro de livros
router.post("/", auth, auth_prof, controller.cadastrar);

// rota para ver todos os livros
router.get("/", controller.ver_todos);

// rota para filtrar um livro por id
router.get("/:id", auth,  controller.ver_id);

// rota para atualizar descrição de um livro
router.patch("/:id", auth,auth_prof, controller.atualizar);

// rota para deletar um livro por id
router.delete("/:id", auth, auth_prof,controller.deletar);

module.exports = router;
