const express = require('express');
const path = require('path');
const compression = require('compression');

const app = express();
const PORT = 3500;

// Enable gzip compression for large files
app.use(compression());

// Serve static files with proper headers
app.use(express.static('public', {
    setHeaders: (res, path) => {
        if (path.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
    }
}));

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`CCNA Quiz server running at http://localhost:${PORT}`);
});
