const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('This is the home page.');
});

app.get('/about', (req, res) => {
    res.send("About us: Rats! We're rats! We're the rats! We prey at night, we stalk at night, we're the rats!");
});

app.get('/contact', (req, res) => {
    res.send('Contact: admin@example.com');
});

app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}`);
})