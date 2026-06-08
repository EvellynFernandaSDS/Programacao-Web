const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

exports.registrar = async (req, res) => {
  try {
    const { nome, email, senha, role } = req.body;
    const usuarioExiste = await Usuario.findOne({ email });
    if (usuarioExiste) return res.status(400).json({ erro: 'E-mail já cadastrado.' });

    const novoUsuario = await Usuario.create({ nome, email, senha, role });
    novoUsuario.senha = undefined;

    res.status(201).json({ mensagem: 'Usuário registrado!', usuario: novoUsuario });
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const usuario = await Usuario.findOne({ email });
    if (!usuario || !(await usuario.compararSenha(senha))) {
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    const token = jwt.sign(
      { id: usuario._id, role: usuario.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({ mensagem: 'Login efetuado!', token });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};