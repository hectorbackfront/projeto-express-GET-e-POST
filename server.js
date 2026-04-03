const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/rota", (req, res) => {
    const nome = req.query.nome;

    res.json({
        mensagem: "GET recebido",
        nome: nome
    });
});

app.post("/rota", (req, res) => {
    const nome = req.body.nome;

    res.json({
        mensagem: "POST recebido",
        nome: nome
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});