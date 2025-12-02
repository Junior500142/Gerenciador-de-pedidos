const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const authMiddleware = require('../middleware/auth');

// Todas as rotas de pedido exigem autenticação 


// POST http://localhost:3000/order
router.post('/', authMiddleware.verifyToken, OrderController.createOrder );

// GET http://localhost:3000/order/list
router.get('/list', authMiddleware.verifyToken, OrderController.listOrders );


// GET http://localhost:3000/order/:orderId
router.get('/:orderId', authMiddleware.verifyToken, OrderController.getOrderById );


// PUT http://localhost:3000/order/:orderId
router.put('/:orderId', authMiddleware.verifyToken, OrderController.updateOrder );


// DELETE http://localhost:3000/order/:orderId
router.delete('/:orderId', authMiddleware.verifyToken, OrderController.deleteOrder );

module.exports = router;
