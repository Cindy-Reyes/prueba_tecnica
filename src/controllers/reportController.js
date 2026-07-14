const ParkingRecord = require('../models/ParkingRecord');
const { diffInMinutes, formatDuration } = require('../utils/time');
const { buildExcelReport } = require('../utils/exportExcel');
const { buildPdfReport } = require('../utils/exportPdf');

function getFilters(query) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    date: query.date || today,
    from: query.from || '00:00',
    to: query.to || '23:59'
  };
}

async function getReportRows(filters) {
  const rows = await ParkingRecord.findForReport(filters);
  return rows.map((r) => {
    const endTime = r.exit_time ? new Date(r.exit_time) : new Date();
    const minutes = diffInMinutes(new Date(r.entry_time), endTime);
    return {
      plate: r.plate,
      duration: formatDuration(minutes),
      type: r.vehicle_type_name,
      amount: r.exit_time ? parseFloat(r.amount_charged) : null
    };
  });
}

async function index(req, res, next) {
  try {
    const filters = getFilters(req.query);
    const rows = await getReportRows(filters);
    res.render('reports/index', { filters, rows });
  } catch (err) {
    next(err);
  }
}

async function exportExcel(req, res, next) {
  try {
    const filters = getFilters(req.query);
    const rows = await getReportRows(filters);
    const buffer = await buildExcelReport(filters, rows);
    res.setHeader('Content-Disposition', `attachment; filename="reporte_${filters.date}.xlsx"`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    next(err);
  }
}

async function exportPdf(req, res, next) {
  try {
    const filters = getFilters(req.query);
    const rows = await getReportRows(filters);
    res.setHeader('Content-Disposition', `attachment; filename="reporte_${filters.date}.pdf"`);
    res.setHeader('Content-Type', 'application/pdf');
    buildPdfReport(filters, rows, res);
  } catch (err) {
    next(err);
  }
}

module.exports = { index, exportExcel, exportPdf };
