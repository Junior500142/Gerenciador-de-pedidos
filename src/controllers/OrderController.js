const Order = require('../models/Order');


const mapRequestToOrder = (requestBody) => {
    // O JSON de entrada tem:
    // "numeroPedido": "v10089015vdb-01",
    // "valorTotal": 10000,
    // "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    // "items": [ { "idItem": "2434", "quantidadeItem": 1, "valorItem": 1000 } ]

    // O JSON de saída deve ter:
    // "orderId": "v10089015vdb",
    // "value": 10000,
    // "creationDate": "2023-07-19T12:24:11.529Z",
    // "items": [ { "productId": 2434, "quantity": 1, "price": 1000 } ]

    const numeroPedido = requestBody.numeroPedido;
    const orderId = numeroPedido.split('-')[0];

    return {
        orderId: orderId,
        value: requestBody.valorTotal,
    
        creationDate: new Date(requestBody.dataCriacao),
        items: requestBody.items.map(item => ({
            productId: String(item.idItem), 
            quantity: item.quantidadeItem,
            price: item.valorItem
        }))
    };
};

exports.createOrder = async (req, res) => {
    try {
        const mappedData = mapRequestToOrder(req.body);
        const newOrder = new Order(mappedData);
        await newOrder.save();
        res.status(201).json({
            message: 'Pedido criado com sucesso!',
            order: newOrder
        });
    } catch (error) {
        if (error.code === 11000) { 
            return res.status(409).json({
                message: 'Erro: Pedido com este ID já existe.',
                error: error.message
            });
        }
        res.status(400).json({
            message: 'Erro ao criar pedido.',
            error: error.message
        });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const orderId = req.params.orderId;
        const order = await Order.findOne({ orderId: orderId });

        if (!order) {
            return res.status(404).json({
                message: 'Pedido não encontrado.'
            });
        }

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao buscar pedido.',
            error: error.message
        });
    }
};

exports.listOrders = async (req, res) => {
    try {
        const orders = await Order.find({});
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao listar pedidos.',
            error: error.message
        });
    }
};


exports.updateOrder = async (req, res) => {
    try {
        const orderId = req.params.orderId;
        const mappedData = mapRequestToOrder(req.body);

        if (mappedData.orderId !== orderId) {
            return res.status(400).json({
                message: 'O ID do pedido na URL não corresponde ao ID no corpo da requisição.'
            });
        }

        const updatedOrder = await Order.findOneAndUpdate(
            { orderId: orderId },
            mappedData,
            { new: true, runValidators: true } 
        );

        if (!updatedOrder) {
            return res.status(404).json({
                message: 'Pedido não encontrado para atualização.'
            });
        }

        res.status(200).json({
            message: 'Pedido atualizado com sucesso!',
            order: updatedOrder
        });
    } catch (error) {
        res.status(400).json({
            message: 'Erro ao atualizar pedido.',
            error: error.message
        });
    }
};

exports.deleteOrder = async (req, res) => {
    try {
        const orderId = req.params.orderId;
        const deletedOrder = await Order.findOneAndDelete({ orderId: orderId });

        if (!deletedOrder) {
            return res.status(404).json({
                message: 'Pedido não encontrado para exclusão.'
            });
        }

        res.status(200).json({
            message: 'Pedido excluído com sucesso!',
            order: deletedOrder
        });
    } catch (error) {
        res.status(500).json({
            message: 'Erro ao excluir pedido.',
            error: error.message
        });
    }
};
