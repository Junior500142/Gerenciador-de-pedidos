const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('ERRO: Variável de ambiente MONGODB_URI não definida.');
    process.exit(1);
}

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Conexão com MongoDB estabelecida com sucesso!'))
    .catch(err => {
        console.error('ERRO ao conectar ao MongoDB:', err.message);
        process.exit(1);
    });

module.exports = mongoose;
