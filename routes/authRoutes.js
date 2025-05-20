const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');


// Rota POST para registro
router.post('/registrar', async (req, res) => {
    const { username, senha } = req.body;
    try {
        await authController.registrarUsuario(username, senha);
        res.json({ 
            success: true,
            message: 'Usuário registrado com sucesso!',
            
        });
      } catch (erro) {
        res.status(400).json({
            success: false,
            error: erro.message || 'Erro ao registrar usuário'
        });
    }
});

// Rota POST para login
router.post('/login', async (req, res) => {
    const { username, senha } = req.body;
    try {
        const mensagem = await authController.validarLogin(username, senha);
        res.json({ 
            success: true,
            message: mensagem 
        });
    } catch (erro) {
        res.status(401).json({
            success: false,
            error: erro.message || 'Credenciais inválidas'
        });
    }
});

module.exports = router;