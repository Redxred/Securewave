const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// Serve static files from the 'public' folder
app.use(express.static('public'));

// Main Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`\n=== SecureWave Dashboard Online ===`);
    console.log(`> Access the UI at: http://localhost:${port}`);
    console.log(`> Press Ctrl+C to stop\n`);
});