const jwt = require("jsonwebtoken");

const db = require("../model/db");
const { tabela_usuario } = require("../model/usuario");
const { eq ,and} = require("drizzle-orm");

module.exports = function  (req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Token não fornecido"
            });
        }

        const [tipo, token] = authHeader.split(" ");

        if (tipo !== "Bearer" || !token) {
            return res.status(401).json({
                message: "Formato do token inválido"
            });
        }

        const dados_usuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const verif_prof =  db.select().from(tabela_usuario).where(and(eq(tabela_usuario.email, dados_usuario.email),eq(tabela_usuario.perfil,"professor")))

        if(verif_prof.length==0){
          return  res.status(401).json({message:"voce não tem permissão para isso!"})
        }
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido ou expirado"
        });
    }
};