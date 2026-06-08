const Curso = require('../models/Curso');

exports.criarCurso = async (req, res) => {
  try {
    const novoCurso = await Curso.create(req.body);
    res.status(201).json(novoCurso);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

exports.listarCursos = async (req, res) => {
  try {
    const cursos = await Curso.find();
    res.status(200).json(cursos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};