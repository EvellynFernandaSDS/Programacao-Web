const mongoose = require('mongoose');

const AlunoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'O nome do aluno é obrigatório'],
    trim: true
  },
  idade: {
    type: Number,
    required: [true, 'A idade é obrigatória'],
    min: [16, 'A idade mínima é 16 anos']
  },
  email: {
    type: String,
    required: [true, 'O e-mail é obrigatório'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Por favor, insira um e-mail válido']
  },
  notas: {
    type: [Number],
    default: []
  },
  curso: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Curso',
    required: [true, 'O aluno deve estar vinculado a um curso válido']
  }
}, { timestamps: true });

module.exports = mongoose.model('Aluno', AlunoSchema);