const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from current directory
app.use(express.static(__dirname));

// Enable CORS for all routes
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// Handle all routes by serving the requested file
app.get('*', (req, res) => {
    const filePath = path.join(__dirname, req.path);
    
    // If the file exists, serve it
    if (req.path === '/' || req.path === '/index.html') {
        res.sendFile(path.join(__dirname, 'index-flipkart.html'));
    } else if (req.path.endsWith('.html')) {
        res.sendFile(filePath);
    } else {
        // For other files, let express.static handle it
        next();
    }
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`🚀 Frontend server running at http://localhost:${PORT}`);
    console.log('📱 Available pages:');
    console.log('   - http://localhost:3000/ (Homepage)');
    console.log('   - http://localhost:3000/login.html?test=1 (Login)');
    console.log('   - http://localhost:3000/signup.html?test=1 (Signup)');
    console.log('   - http://localhost:3000/category.html (Categories)');
    console.log('   - http://localhost:3000/cart.html (Cart)');
    console.log('   - http://localhost:3000/admin.html (Admin)');
    console.log('🔧 Backend API: http://localhost:8082');
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down frontend server...');
    process.exit(0);
});
