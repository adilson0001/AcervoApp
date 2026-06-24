const express = require("express");
const router = express.Router();
const controller = require("../controller/usuario.controller");
const auth = require("../middlewares/auth");
const auth_prof = require("../middlewares/auth.prof");


// === CRUD de usuarios ===
router.post("/", controller.cadastrar);

router.get("/", auth, auth_prof, controller.listar);

router.get("/:id", auth, auth_prof, controller.filtrar);

router.patch("/:id", auth, auth_prof, controller.atualizar);

router.delete("/:id", auth, controller.deletar);

// === LOGIN ===

router.post("/login", controller.login);

module.exports = router;
