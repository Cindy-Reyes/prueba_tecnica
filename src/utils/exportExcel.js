const ExcelJS = require('exceljs');

async function buildExcelReport(filters, rows) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Reporte');

  sheet.addRow([`Fecha: ${filters.date} (d/m/y) - Desde: ${filters.from} // Hasta: ${filters.to}`]);
  sheet.addRow([]);

  const header = sheet.addRow(['Num. Placa', 'Tiempo Estacionado', 'Tipo', 'Cantidad a Pagar']);
  header.font = { bold: true };

  rows.forEach((r) => {
    sheet.addRow([
      r.plate,
      r.duration,
      r.type,
      r.amount === null ? 'En curso' : Number(r.amount.toFixed(2))
    ]);
  });

  sheet.columns.forEach((col) => {
    col.width = 24;
  });

  return workbook.xlsx.writeBuffer();
}

module.exports = { buildExcelReport };
