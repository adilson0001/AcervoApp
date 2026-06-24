const { drizzle } = require("drizzle-orm/node-postgres");
require("dotenv").config();

const db = drizzle(process.env.DATABASE_URL);
console.log("Banco de dados conectado com sucesso!");

module.exports = db;
