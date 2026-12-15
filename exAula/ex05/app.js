const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Página inicial');
});

app.get('/sobre', (req, res) => {
    res.send('Página sobre');
});

app.get('/funcionario/:nome/:cargo', (req, res) => {
    res.send(req.params);
});

app.listen(8081, () => {
    console.log('Servidor rodando!');
});