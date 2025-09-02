import express from "express";
import livros from "./livrosRoutes.js";

const routes = (app) => {
    app.route("/").get((request, response) => response.status(200).send("Curso de Node js"));

    app.use(express.json(), livros);
};

export default routes;