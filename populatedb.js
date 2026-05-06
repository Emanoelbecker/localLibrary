#! /usr/bin/env node

console.log(
  'This script populates some test users to your database. Specified database as argument - e.g.: node populatedb "mongodb+srv://cooluser:coolpassword@cluster0.cojoign.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0"'
);

// Get arguments passed on command line
const userArgs = process.argv.slice(2);

const Usuario = require("./models/usuario");



const usuarios = [];


const mongoose = require("mongoose");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Should be connected?");
  await createUsuarios();
  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}

// We pass the index to the ...Create functions so that, for example,
// usuario[0] will always be the first usuario, regardless of the order
// in which the elements of promise.all's argument complete.


async function usuarioCreate(index, nome, senha, email, dataDeNascimento, observacao) {
  const usuariodetail = {
    nome,
    senha,
    email,
    dataDeNascimento,
    observacao,
  };


  const usuario = new Usuario(usuariodetail);
  await usuario.save();
  usuarios[index] = usuario;
  console.log(`Added usuario: ${nome}`);
}







async function createUsuarios() {
  console.log("Adding Usuarios");
  await Promise.all([
    usuarioCreate(
      0,
      "João Silva",
      "senha123",
      "joao.silva@email.com",
      new Date(1990, 5, 15),
      "Leitor ativo de ficção científica"
    ),
    usuarioCreate(
      1,
      "Maria Santos",
      "senha456",
      "maria.santos@email.com",
      new Date(1985, 2, 22),
      "Gosta de histórias de fantasia"
    ),
    usuarioCreate(
      2,
      "Pedro Oliveira",
      "senha789",
      "pedro.oliveira@email.com",
      new Date(1995, 8, 10),
      "Preferência por livros de aventura"
    ),
    usuarioCreate(
      3,
      "Ana Costa",
      "senha321",
      "ana.costa@email.com",
      new Date(1992, 11, 5),
      "Apaixonada por romances clássicos"
    ),
    usuarioCreate(
      4,
      "Carlos Ferreira",
      "senha654",
      "carlos.ferreira@email.com",
      new Date(1988, 3, 18),
      "Interesse em literatura internacional"
    ),
    usuarioCreate(
      5,
      "Lucas Mendes",
      "senha111",
      "lucas.mendes@email.com",
      new Date(1998, 0, 30),
      "Novo membro, ainda descobrindo preferências"
    ),
    usuarioCreate(
      6,
      "Juliana Rocha",
      "senha222",
      "juliana.rocha@email.com",
      new Date(1993, 6, 12),
      "Participa ativamente de discussões"
    ),
  ]);
}


