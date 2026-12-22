
const express = require('express');

const app = express();

// Custom middleware
const myMiddleware = (req, res, next) => {
    console.log("Request Method:", req.method);
    console.log("Request URL:", req.url);

    next();
};

// Use middleware
app.use(myMiddleware);

// Home route
app.get('/', (req, res) => {
    res.send("Welcome to Home Page");
});

// About route
app.get('/about', (req, res) => {
    res.send("Welcome to About Page");
});

// Contact route
app.get('/contact', (req, res) => {
    res.send("Welcome to Contact Page");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
