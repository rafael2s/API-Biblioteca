import express, { request, response } from "express";
import conectaNaDatabase from "./config/dbConnect.js";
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

app.delete("/livros/:id", (request, response) => {
    const index = buscaLivro(request.params.id);
    livros.splice(index, 1);
    response.status(200).send("Livro removido com sucesso");
});

export default app;

