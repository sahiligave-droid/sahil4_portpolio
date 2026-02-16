const downloadBtn = document.getElementById('download-json-btn');

downloadBtn.addEventListener('click', () => {
    // 1. Get the data from localStorage
    const data = localStorage.getItem('userResponses');

    if (!data || data === "[]") {
        alert("No responses found to download!");
        return;
    }

    // 2. Create a Blob (a file-like object of immutable, raw data)
    const blob = new Blob([data], { type: 'application/json' });

    // 3. Create a temporary "anchor" element to trigger the download
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = responses_${new Date().toLocaleDateString()}.json; // Filename with date
    
    // 4. Trigger the click and clean up
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
});

