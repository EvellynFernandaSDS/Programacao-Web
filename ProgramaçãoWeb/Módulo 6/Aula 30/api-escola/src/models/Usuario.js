const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UsuarioSchema = new mongoose.Schema({
  nome: { type: String, required: [true, 'O nome é obrigatório'], trim: true },
  email: { type: String, required: [true, 'O e-mail é obrigatório'], unique: true, lowercase: true },
  senha: { type: String, required: [true, 'A senha é obrigatória'], minlength: [6, 'Mínimo 6 caracteres'] },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true });

UsuarioSchema.pre('save', async function () {
  if (!this.isModified('senha')) return;
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.senha = await bcrypt.hash(this.senha, salt);
  } catch (error) {
    throw error; 
  }
});

UsuarioSchema.methods.compararSenha = async function (senhaDigitada) {
  return await bcrypt.compare(senhaDigitada, this.senha);
};

module.exports = mongoose.model('Usuario', UsuarioSchema);