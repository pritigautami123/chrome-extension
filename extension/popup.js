document.addEventListener('DOMContentLoaded', async () => {
    const reportContainer = document.getElementById('reportContainer');
    const reportText = document.getElementById('reportText');
    const loader = document.getElementById('loader');

    try {
        const response = await fetch('http://localhost:3004/api/analytics');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        
        loader.style.display = 'none';
        reportText.textContent = data.report;
        reportContainer.style.display = 'block';
    } catch (error) {
        loader.style.display = 'none';
        reportText.textContent = "Error fetching data. Is the backend running?";
        reportText.style.color = "red";
        reportContainer.style.display = 'block';
    }
});
