// Modal functionality
const openBtn = document.getElementById('openModal');
const modal = document.getElementById('modalContainer');
const backBtn = document.getElementById('backBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Open modal
openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

// Close modal and simulate back
backBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    window.history.back(); // Simulate going back to the previous page
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Generate and download PDF receipt
downloadBtn.addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add content to PDF
    doc.setFontSize(20);
    doc.text('Comprobante de Pago', 20, 30);
    doc.setFontSize(12);
    doc.text('Fecha: ' + new Date().toLocaleDateString(), 20, 50);
    doc.text('Monto: $100.00', 20, 60);
    doc.text('Descripción: Pago procesado exitosamente.', 20, 70);
    doc.text('Gracias por tu compra.', 20, 90);

    // Download the PDF
    doc.save('comprobante.pdf');
});