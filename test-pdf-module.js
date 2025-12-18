// Test pdf-parse import
async function testPdfParse() {
    try {
        const pdfParse = await import('pdf-parse');
        console.log('pdfParse keys:', Object.keys(pdfParse));
        console.log('pdfParse.default:', typeof pdfParse.default);
        console.log('pdfParse itself:', typeof pdfParse);
        console.log('Is pdfParse a function?', typeof pdfParse === 'function');
        console.log('Is pdfParse.default a function?', typeof pdfParse.default === 'function');
    } catch (error) {
        console.error('Error:', error);
    }
}

testPdfParse();
