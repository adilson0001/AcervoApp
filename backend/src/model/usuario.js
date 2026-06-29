const { pgTable, uuid, varchar, boolean } = require("drizzle-orm/pg-core");

const tabela_usuario = pgTable("tabela_usuario", {
  id: uuid().primaryKey().defaultRandom(),
  nome: varchar({ length: 50 }).notNull(),
  email: varchar({ length: 100 }).notNull().unique(),
  senha: varchar({ length: 55 }).notNull(),
  perfil: varchar({ length: 20 }).notNull().default("usuario"),
});

module.exports = { tabela_usuario };
