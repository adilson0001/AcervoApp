const { pgTable, uuid, varchar, boolean } = require("drizzle-orm/pg-core");
const { tabela_usuario } = require("./usuario");



const tabela_livro = pgTable("tabela_livro", {
  id: uuid().primaryKey().defaultRandom(),
  titulo: varchar({ length: 20 }).notNull().unique(),
  descricao: varchar({ length: 100 }),  
  status: boolean().notNull().default(false),
  autor: varchar({length:55}).notNull(),
  editora: varchar({length:55}),
  idUser: uuid().references(()=>tabela_usuario.id),

});


module.exports = {tabela_livro};


