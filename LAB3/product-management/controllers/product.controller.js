const { v4: uuidv4 } = require('uuid');
const db = require('../services/dynamodb.service');

exports.getAll = async (req, res) => {
    const data = await db.getAll();
    res.render('products/list', { products: data.Items });
};

exports.showCreateForm = (req, res) => {
    res.render('products/create');
};

exports.create = async (req, res) => {
    const { name, price, quantity } = req.body;

    await db.create({
        id: uuidv4(),
        name,
        price: Number(price),
        quantity: Number(quantity),
        url_image: req.file.location
    });

    res.redirect('/products');
};

exports.showEditForm = async (req, res) => {
    const data = await db.getById(req.params.id);
    res.render('products/edit', { product: data.Item });
};

exports.update = async (req, res) => {
    const { name, price, quantity } = req.body;

    const url = req.file ? req.file.location : req.body.oldImage;

    await db.update(req.params.id, {
        name,
        price: Number(price),
        quantity: Number(quantity),
        url_image: url
    });

    res.redirect('/products');
};

exports.remove = async (req, res) => {
    await db.remove(req.params.id);
    res.redirect('/products');
};

