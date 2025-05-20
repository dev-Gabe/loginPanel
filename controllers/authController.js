const bcrypt = require('bcrypt');
const db = require('../database/db');

async function registrarUsuario(username, senha) {
    // Validação adicional
    if (!username || !senha) {
        throw new Error('Username e senha são obrigatórios');
    }
    if (username.length < 3) {
        throw new Error('Username deve ter pelo menos 3 caracteres');
    }
    if (senha.length < 6) {
        throw new Error('Senha deve ter pelo menos 6 caracteres');
    }

    const saltRounds = 10;
    const senhaHash = await bcrypt.hash(senha, saltRounds);
    
    return new Promise((resolve, reject) => {
        db.run(
            'INSERT INTO usuarios (username, senha_hash) VALUES (?, ?)',
            [username, senhaHash],
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        reject(new Error('Usuário já existe'));
                    } else {
                        reject(new Error('Erro ao registrar usuário'));
                    }
                } else {
                    resolve('Usuário registrado com sucesso!');
                }
            }
        );
    });
}

async function validarLogin(username, senha) {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT senha_hash FROM usuarios WHERE username = ?',
            [username],
            async (err, row) => {
                if (err) reject('Erro no servidor');
                else if (!row) reject('Usuário não encontrado');
                else {
                    const senhaValida = await bcrypt.compare(senha, row.senha_hash);
                    if (senhaValida) resolve('Login bem-sucedido!');
                    else reject('Senha incorreta');
                }
            }
        );
    });
}

module.exports = { registrarUsuario, validarLogin };