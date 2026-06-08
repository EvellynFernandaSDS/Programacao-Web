const Aluno = require('../models/Aluno');

// CREATE - Criar aluno
exports.criarAluno = async (req, res) => {
  try {
    const novoAluno = await Aluno.create(req.body);
    res.status(201).json(novoAluno);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

// READ - Listar com filtros por Query Params (ex: ?idade=20)
exports.listarAlunos = async (req, res) => {
  try {
    const filtros = { ...req.query };

    // Se filtrarem por nome, faz uma busca parcial com Regex (não precisa ser exato)
    if (filtros.nome) {
      filtros.nome = { $regex: filtros.nome, $options: 'i' };
    }

    const alunos = await Aluno.find(filtros).populate('curso');
    res.status(200).json(alunos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// READ - Buscar único por ID
exports.buscarPorId = async (req, res) => {
  try {
    const aluno = await Aluno.findById(req.params.id).populate('curso');
    if (!aluno) return res.status(404).json({ mensagem: 'Aluno não encontrado' });
    res.status(200).json(aluno);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};


exports.atualizarAluno = async (req, res) => {
  try {
    const alunoAtualizado = await Aluno.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('curso');

    if (!alunoAtualizado) return res.status(404).json({ mensagem: 'Aluno não encontrado' });
    res.status(200).json(alunoAtualizado);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
};

exports.deletarAluno = async (req, res) => {
  try {
    const alunoDeletado = await Aluno.findByIdAndDelete(req.params.id);
    if (!alunoDeletado) return res.status(404).json({ mensagem: 'Aluno não encontrado' });
    res.status(200).json({ mensagem: 'Aluno removido com sucesso!' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};