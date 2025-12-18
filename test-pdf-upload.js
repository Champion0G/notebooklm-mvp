// Quick test for PDF upload API
const testPDFUpload = async () => {
    try {
        // Create a simple test - just check if the endpoint responds
        const response = await fetch('http://localhost:3000/api/upload-pdf', {
            method: 'POST',
            body: new FormData() // Empty form data to test error handling
        });

        const data = await response.json();
        console.log('Response status:', response.status);
        console.log('Response data:', data);

        if (response.status === 400 && data.error === 'No PDF file provided') {
            console.log('✅ API endpoint is working correctly (returns proper error for missing file)');
        } else {
            console.log('❌ Unexpected response');
        }
    } catch (error) {
        console.error('❌ Error:', error);
    }
};

testPDFUpload();
