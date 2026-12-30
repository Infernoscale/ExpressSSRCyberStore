const express = require('express');
const app = express();
const path = require('path');

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse URL-encoded bodies (for forms)
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Dummy Data for Products
const products = [
    { id: 1, name: 'Neon Cyber Headset', price: 199.99, image: 'https://placehold.co/400x300/1a1a1a/bb86fc?text=Headset', description: 'Immersive audio with neon glow.' },
    { id: 2, name: 'Holographic Keyboard', price: 149.50, image: 'https://placehold.co/400x300/1a1a1a/03dac6?text=Keyboard', description: 'Typing from the future.' },
    { id: 3, name: 'Quantum Mouse', price: 89.99, image: 'https://placehold.co/400x300/1a1a1a/cf6679?text=Mouse', description: 'Precision beyond reality.' },
    { id: 4, name: 'Data Stream Monitor', price: 499.00, image: 'https://placehold.co/400x300/1a1a1a/3700b3?text=Monitor', description: 'Crystal clear data visualization.' }
];

// Routes

// Home Page
app.get('/', (req, res) => {
    res.render('index', {
        title: 'CyberStore - Home',
        products: products
    });
});

// Order Page
app.get('/order', (req, res) => {
    const productId = req.query.product;
    let selectedProduct = null;
    if (productId) {
        selectedProduct = products.find(p => p.id == productId);
    }
    res.render('order', {
        title: 'CyberStore - Place Order',
        selectedProduct: selectedProduct,
        message: null
    });
});

// Handle Order Submission
app.post('/order', (req, res) => {
    const { name, email, address, product } = req.body;
    console.log(`Order Received: 
        Name: ${name}
        Email: ${email}
        Address: ${address}
        Product: ${product}
    `);

    // In a real app, we would save to DB here.

    res.render('order', {
        title: 'CyberStore - Order Confirmation',
        selectedProduct: null,
        message: 'Order placed successfully! We will contact you shortly.'
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
