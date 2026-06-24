const { pgTable, uuid, varchar } = require("drizzle-orm/pg-core");

const tabela_usuario = pgTable("tabela_usuario", {
  id: uuid().primaryKey().defaultRandom(),
  nome: varchar({ length: 100 }).notNull(),
  email: varchar({ length: 100 }).notNull().unique(),
  senha: varchar({ length: 255 }).notNull(),
  perfil: varchar({ length: 20 }).notNull(),
});

module.exports = { tabela_usuario };
