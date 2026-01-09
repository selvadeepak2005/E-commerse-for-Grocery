const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Serve static files from current directory
app.use(express.static(__dirname));

// Handle specific routes
app.get('/contact.html', (req, res) => {
    const filePath = path.join(__dirname, 'contact.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Contact page not found');
    }
});

app.get('/category.html', (req, res) => {
    const filePath = path.join(__dirname, 'category.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Category page not found');
    }
});

app.get('/orders.html', (req, res) => {
    const filePath = path.join(__dirname, 'orders.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Orders page not found');
    }
});

app.get('/checkout.html', (req, res) => {
    const filePath = path.join(__dirname, 'checkout.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Checkout page not found');
    }
});

app.get('/admin.html', (req, res) => {
    const filePath = path.join(__dirname, 'admin.html');
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).send('Admin page not found');
    }
});

// Default route - serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index-flipkart.html'));
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Available pages:');
    console.log('- http://localhost:3000/ (Homepage)');
    console.log('- http://localhost:3000/contact.html');
    console.log('- http://localhost:3000/category.html');
    console.log('- http://localhost:3000/orders.html');
    console.log('- http://localhost:3000/checkout.html');
    console.log('- http://localhost:3000/admin.html');
});
