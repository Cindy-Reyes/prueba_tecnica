const PDFDocument = require('pdfkit');

const START_X = 40;
const COL_WIDTHS = [110, 150, 130, 130];
const HEADERS = ['Num. Placa', 'Tiempo Estacionado', 'Tipo', 'Cantidad a Pagar'];

function drawRow(doc, values, y) {
  let x = START_X;
  values.forEach((val, i) => {
    doc.text(String(val), x, y, { width: COL_WIDTHS[i] });
    x += COL_WIDTHS[i];
  });
}

function buildPdfReport(filters, rows, res) {
  const doc = new PDFDocument({ margin: 40, size: 'A4' });
  doc.pipe(res);

  doc.fontSize(16).text('Reporte de Estacionamiento', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(11).font('Helvetica').text(
    `Fecha: ${filters.date} (d/m/y) - Desde: ${filters.from} // Hasta: ${filters.to}`
  );
  doc.moveDown();

  let y = doc.y;
  doc.font('Helvetica-Bold').fontSize(11);
  drawRow(doc, HEADERS, y);
  y += 20;
  const tableWidth = COL_WIDTHS.reduce((a, b) => a + b, 0);
  doc.moveTo(START_X, y - 4).lineTo(START_X + tableWidth, y - 4).stroke();

  doc.font('Helvetica').fontSize(10);
  if (rows.length === 0) {
    doc.text('No hay registros para el rango seleccionado.', START_X, y);
  }

  rows.forEach((r) => {
    if (y > 750) {
      doc.addPage();
      y = 40;
    }
    drawRow(
      doc,
      [r.plate, r.duration, r.type, r.amount === null ? 'En curso' : `$${r.amount.toFixed(2)}`],
      y
    );
    y += 20;
  });

  doc.end();
}

module.exports = { buildPdfReport };
