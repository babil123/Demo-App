const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to EKS CI/CD Project');
});

app.get('/health', (req, res) => {
    res.status(200).send('Healthy');
});

app.listen(3000, () => {
    console.log('Application running on port 3000');
});