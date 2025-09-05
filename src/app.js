import express from "express";
import conectaNaDatabase from "./config/dbConnect.js";
import manipulador404 from "./middllewares/manipulador404.js";
import manipuladorDeErros from "./middllewares/manipuladorDeErros.js";
import routes from "./routes/index.js";

const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.error("Erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com o banco de data com sucesso!");
});

const app = express();
routes(app);

app.use(manipulador404);

// Middleware de erro, normalmente recebe 4 parametros... fundção do express
 
app.use(manipuladorDeErros);

export default app;

