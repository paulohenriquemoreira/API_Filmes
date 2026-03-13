//Importar o Framework Express

const express = require("express");

//Criando servidor
const app = express();

//Criando rota principal (/)
//Estrutura: servidor.verbo("caminho", (req, res)=> {Função})

app.get("/", (req, res) => {
  res.send("API de Filmes");
});

//Criação da porta (onde servidor roda)
const PORT = 3000;

//Servidor (app), escute (listen) a nossa porta(PORT) e faça tal coisa: Mostre no local
app.listen(PORT, () => {
  console.log(` Servidor rodando na porta http:localhost:${PORT}`);
});

//Criando mini banco de dados, array de objetos [{}, {},{}] - formato JSON

const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Velozes e Furiosos 5",
    genero: "Ação",
  },
  {
    id: 3,
    titulo: "As branquelas",
    genero: "Comédia",
  },
  {
    id: 4,
    titulo: "O poderoso chefão",
    genero: "Drama",
  },
  {
    id: 5,
    titulo: "Missão impossível",
    genero: "Ação",
  },
  {
    id: 6,
    titulo: "Oblivion",
    genero: "Ficção Científica",
  },
  {
    id: 7,
    titulo: "Titanic",
    genero: "Romance",
  },
  {
    id: 8,
    titulo: "The Matrix",
    genero: "Ficção Científica",
  },
  {
    id: 9,
    titulo: "The Godfather",
    genero: "Crime",
  },
  {
    id: 10,
    titulo: "Jurassic Park",
    genero: "Aventura",
  },
  {
    id: 11,
    titulo: "The Dark Knight",
    genero: "Ação",
  },
  {
    id: 12,
    titulo: "Forrest Gump",
    genero: "Drama",
  },
  {
    id: 13,
    titulo: "Toy Story",
    genero: "Animação",
  },
  {
    id: 14,
    titulo: "The Conjuring",
    genero: "Terror",
  },
  {
    id: 15,
    titulo: "Gladiator",
    genero: "Histórico",
  },
  {
    id: 16,
    titulo: "The Hangover",
    genero: "Comédia",
  },
  {
    id: 17,
    titulo: "Interstellar",
    genero: "Ficção Científica",
  },
  {
    id: 18,
    titulo: "Avatar",
    genero: "Fantasia",
  },
  {
    id: 19,
    titulo: "Rocky",
    genero: "Esporte",
  },
  {
    id: 20,
    titulo: "The Silence of the Lambs",
    genero: "Suspense",
  },
  {
    id: 21,
    titulo: "Finding Nemo",
    genero: "Animação",
  },
  {
    id: 22,
    titulo: "Mad Max: Fury Road",
    genero: "Ação",
  },
  {
    id: 23,
    titulo: "The Notebook",
    genero: "Romance",
  },
  {
    id: 24,
    titulo: "Parasite",
    genero: "Drama",
  },
  {
    id: 25,
    titulo: "Shrek",
    genero: "Comédia",
  },
  {
    id: 26,
    titulo: "The Exorcist",
    genero: "Terror",
  },
];

//Criando uma rota para mostrar os filmes

app.get("/filmes", (req, res) => {
  res.json(filmes);
});

//Parâmetros de rotas

app.get("/filmes/:id", (req, res) => {
  const idQueFoiPegoNaURL = Number(req.params.id);

  const filmesEncontrado = filmes.find(
    (filmes) => filmes.id === idQueFoiPegoNaURL,
  );

  //retorne em formato JSON

  res.json(filmesEncontrado);

});


// Cadastrando um novo filme

app.post("filmes", (req, res) => {

    filmes.push(req.body) //Adicionar o filme no fim da array
    res.send("Filme cadastrado com sucesso!")

})
