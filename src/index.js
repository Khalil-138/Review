//primeiro file //index.chama router
import express from 'express'
import bancodados from './config/database.js'
import router from './router/produto.js'
//gambiarra pra teste
//import Produto from './model/produto.js'
//importar router from './router/produtos.js'

//testar no postman localhost:3000/api/v1/produtos

const app = express()
app.use(express.json())

app.use ('/api/v1', router)

//iniciar o servidor
const port = 3000
//connectar com o banco

bancodados.db
    .sync({ force: false })
    .then(() => {
        app.listen(port, () => {
            console.log("Servidor rodando na porta" + port)
        })
    })
    .catch((e) => {
        console.log("Não foi possível conectar com o banco: " + e)
    })

app.listen(port, () => {
    console.log("Servidor rodando na porta" + port)
})