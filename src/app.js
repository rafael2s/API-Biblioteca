import express, { request, response } from "express";
import conectaNaDatabase from "./config/dbConnect.js";
import livro from "./models/Livro.js";

const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.error("Erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com o banco deita com sucesso!");
});

const app = express();
app.use(express.json());

app.get("/", (request, response) => {
    response.status(200).send("Curso de Node JS");
});

app.get("/livros", async (request, response) => {
    const listaLivros = await livro.find({}); //.find metodo do mongoose
    response.status(200).json(listaLivros);
});
                // : significar que é um parametro variavel no Express
app.get("/livros/:id", (request, response) => {
    const index = buscaLivro(request.params.id);
    response.status(200).json(livros[index]);
});

app.post("/livros", (request, response) => {
    livros.push(request.body);
    response.status(201).send("Livro cadastrado com sucesso!");
});

app.put("/livros/:id", (request, response) => {
    const index = buscaLivro(request.params.id);
    livros[index].titulo = request.body.titulo;
    response.status(200).json(livros);
})

app.delete("/livros/:id", (request, response) => {
    const index = buscaLivro(request.params.id);
    livros.splice(index, 1);
    response.status(200).send("Livro removido com sucesso");
});

export default app;

