function generateBarcode() {
    const input = document.getElementById('barcodeInput');
    const value = input ? input.value.trim() : '';
    if (!value) {
        return alert('Input null');
    }

    try {
        // Render to an offscreen canvas, then convert to PNG and show in the preview image
        const canvas = document.createElement('canvas');
        JsBarcode(canvas, value, {
            format: 'CODE128',
            width: 2,
            height: 80,
            displayValue: true
        });

        const img = document.getElementById('barcodeImg');
        if (img) {
            img.src = canvas.toDataURL('image/png');
        }
    } catch (err) {
        console.error(err);
        alert('Failed to generate barcode');
    }
}

// Wire up button after DOM loads
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('generateBtn');
    if (btn) btn.addEventListener('click', generateBarcode);
});
