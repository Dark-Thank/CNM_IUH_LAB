const express = require('express');
const router = express.Router();
const controller = require('../controllers/product.controller');
const upload = require('../middlewares/upload');

router.get('/', controller.getAll);
router.get('/create', controller.showCreateForm);
router.post('/create', upload.single('image'), controller.create);

router.get('/edit/:id', controller.showEditForm);
router.put('/edit/:id', upload.single('image'), controller.update);

router.delete('/delete/:id', controller.remove);

module.exports = router;
