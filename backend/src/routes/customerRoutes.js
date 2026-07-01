const express = require('express');
const customerController = require('../controllers/customerController');

const router = express.Router();

router.get('/', customerController.getCustomers);
router.post('/', customerController.addCustomer);
router.patch('/:id/serve', customerController.serveCustomer);
router.patch('/:id/complete', customerController.completeCustomer);
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;
