const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/reportes', reportController.index);
router.get('/reportes/excel', reportController.exportExcel);
router.get('/reportes/pdf', reportController.exportPdf);

module.exports = router;
