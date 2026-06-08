const mongoose = require('mongoose');

const CursoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'O nome do curso é obrigatório'],
    trim: true
  },
  area: {
    type: String,
    required: [true, 'A área do curso é obrigatória']
  }
}, { timestamps: true });

module.exports = mongoose.model('Curso', CursoSchema);