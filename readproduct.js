const fs = require('fs');

const data = fs.readFileSync('product.json', 'utf-8');

const product = JSON.parse(data);

console.log("Product Object:", product);