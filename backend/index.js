const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");

const db = require("./src/model/db");
const router_livro = require("./src/view/livro.routes");
const router_usuarios = require("./src/view/usuario.routes");

app.use(cors());
app.use(express.json());

app.use("/livro", router_livro);
app.use("/usuario", router_usuarios);

const port = process.env.PORT;

app.listen(port, () => {
  console.log("Servidor Ativado na porta", port);
});
