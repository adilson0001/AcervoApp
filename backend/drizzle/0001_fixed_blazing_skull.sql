ALTER TABLE "tabela_livro" ALTER COLUMN "titulo" SET DATA TYPE varchar(55);--> statement-breakpoint
ALTER TABLE "tabela_livro" ADD COLUMN "descricao" varchar(200);--> statement-breakpoint
ALTER TABLE "tabela_livro" ADD CONSTRAINT "tabela_livro_titulo_unique" UNIQUE("titulo");