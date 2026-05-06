const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const UsuarioSchema = new Schema({
  nome: { type: String, required: true, minLength: 2, maxLength: 30 },
  senha: { type: String, required: true, minLength: 6, maxLength: 20 },
  email: { type: String, required: true, maxLength: 40 },
  dataDeNascimento: { type: Date },
  observacao: { type: String, maxLength: 100 },
});

// Export model
module.exports = mongoose.model("Usuario", UsuarioSchema);