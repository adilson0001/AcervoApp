const express = require("express");
const router = express.Router();
const controller = require("../controller/usuario.controller");



// rota para cadastro usuarios
router.post("/cadastro",  controller.cadastrar);
router.post("/login",  controller.login);



module.exports = router;
