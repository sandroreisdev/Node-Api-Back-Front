const express = require('express')
const app = express()

const cors = require('cors')

app.use(express.json())
app.use(cors())

let filmes = [
    {nome: "Titanic", image: "https://m.media-amazon.com/images/I/71DEh6crcqL._UF1000,1000_QL80_.jpg"},
    {nome: "A Rede", image: "https://m.media-amazon.com/images/S/pv-target-images/048eb8b00e8ae27418a6fd61aa87f5d06bb4e9f812a6b34ac8beca32bdf04e32.jpg"},
    {nome: "Ainda Estou Aqui", image: "https://static.stealthelook.com.br/wp-content/uploads/2025/06/melhores-filmes-brasileiros-ainda-estou-aqui-20250617022247.jpg"},
    {nome: "Ghost", image: "https://upload.wikimedia.org/wikipedia/pt/d/d2/Ghost_poster-51535.jpg"},
]

app.get('/', (req,res) => {
    res.send(filmes)
})

app.post('/cadastrar', (req,res) => {
    const novoDado = req.body
    filmes.push(novoDado)
    res.send("Filme cadastrado com sucesso")
})

app.put('/alterar/:id', (req,res) => {
    const id = req.params.id
    const novoDado = req.body
    filmes[id] = novoDado
    res.send("Filme alterado com sucesso")
})

app.delete('/deletar', (req,res) => {
    
})

const port = 8081
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})