const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;


exports.verifyToken = (req, res, next) => {
  
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({
            message: 'Acesso negado. Token não fornecido.'
        });
    }

    try {
        
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; 
        next();
    } catch (error) {
        return res.status(403).json({
            message: 'Token inválido ou expirado.',
            error: error.message
        });
    }
};

exports.generateToken = (req, res) => {
    const payload = {
        userId: 'user-123',
        username: 'teste_user',
        role: 'admin'
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({
        message: 'Token gerado com sucesso (apenas para demonstração).',
        token: token
    });
};
