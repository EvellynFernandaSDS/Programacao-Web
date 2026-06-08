const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const { protegerRota, verificarPerfil } = require('../middlewares/authMiddleware');

router.get('/', protegerRota, alunoController.listarAlunos);
router.get('/:id', protegerRota, alunoController.buscarPorId);

router.post('/', protegerRota, verificarPerfil('admin'), alunoController.criarAluno);
router.put('/:id', protegerRota, verificarPerfil('admin'), alunoController.atualizarAluno);
router.delete('/:id', protegerRota, verificarPerfil('admin'), alunoController.deletarAluno);

module.exports = router;