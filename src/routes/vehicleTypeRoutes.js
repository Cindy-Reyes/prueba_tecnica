const express = require('express');
const router = express.Router();
const vehicleTypeController = require('../controllers/vehicleTypeController');

router.get('/tipos-vehiculo', vehicleTypeController.index);
router.post('/tipos-vehiculo', vehicleTypeController.create);
router.get('/tipos-vehiculo/:id/editar', vehicleTypeController.editForm);
router.post('/tipos-vehiculo/:id', vehicleTypeController.update);
router.post('/tipos-vehiculo/:id/eliminar', vehicleTypeController.remove);

module.exports = router;
