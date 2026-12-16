const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

router.get('/products', (req, res) => {
    res.json(products);
});

router.get('/products/:brand', blockSpecialBrand, (req, res) => {
    const { brand } = req.params;
    const filteredProducts = products.filter(product => product.brand === brand);
    res.json(filteredProducts);
});

router.get('/products/id/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(product => product.id === id);

    if (!product) {
        return res.status(404).send('Product not found');
    }

    res.json(product);
});

router.get('/productswitherror', (req, res) => {
    const err = new Error('processing error');
    err.statusCode = 400;
    throw err;
});

module.exports = router;