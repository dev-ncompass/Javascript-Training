const fs = require('fs');

// Read the file
const data = fs.readFileSync('product.json', 'utf-8');

// Convert JSON string to object
const product = JSON.parse(data);

console.log("Product Object:", product);