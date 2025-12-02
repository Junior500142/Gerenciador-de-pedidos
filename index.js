require('dotenv').config();
const express = require('express');
const orderRoutes = require('./src/routes/orderRoutes');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

require('./src/config/db');

app.use(express.json());

const authMiddleware = require('./src/middleware/auth');
app.use('/order', orderRoutes);

app.get('/auth/token', authMiddleware.generateToken);

const swaggerDocument = YAML.load(path.join(__dirname, 'docs', 'swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
    res.send('API de Gerenciamento de Pedidos está rodando!');
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ message: 'Ocorreu um erro interno no servidor.', error: err.message });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Documentação da API disponível em http://localhost:${PORT}/api-docs` );
});
