const jwt = require('jsonwebtoken');

const protegerRota = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decodificado = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioLogado = decodificado;
    next();
  } catch (error) {
    return res.status(403).json({ erro: 'Token inválido ou expirado.' });
  }
};

const verificarPerfil = (...perfisPermitidos) => {
  return (req, res, next) => {
    if (!req.usuarioLogado || !perfisPermitidos.includes(req.usuarioLogado.role)) {
      return res.status(403).json({ erro: 'Acesso proibido para o seu perfil.' });
    }
    next();
  };
};

module.exports = { protegerRota, verificarPerfil };