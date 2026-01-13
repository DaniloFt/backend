//comando incial da aplicacao
const express = require('express');

//instancia do express
const app = express();

//rota enviando uma mansagem
app.get("/", (req, res) => {
    res.json({
        message: "Olá"
    });
});

const PORT = 3000;

//porta -- criando uma variável secreta, ou seja, a porta é gerada automaticamente pelo site utilizando o process.env
app.listen(process.env.PORT  || PORT, () =>{
    console.log('Estou rodando na porta ' + PORT)
}) 