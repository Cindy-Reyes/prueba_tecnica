const express = require('express');
const router = express.Router();
const parkingController = require('../controllers/parkingController');

router.get('/', parkingController.index);
router.post('/entradas', parkingController.registerEntry);
router.post('/salidas/:id', parkingController.registerExit);

module.exports = router;
