const fs = require('fs'); //file system module

const product = {
  id: 1,
  name: "Laptop",
  price: 45000,
  brand: "Dell",
  specs: {
    ram: "16GB",
    storage: "512GB SSD",
    processor: "Intel i7"
  }
};

const jsonString = JSON.stringify(product);

fs.writeFileSync('product.json', jsonString);
console.log("JSON saved to product.json");