// Create a Map
let userInfo = new Map();

// Add key-value pairs
userInfo.set("name", "Aarav");
userInfo.set("age", 25);
userInfo.set(true, "Active user"); // Boolean key
userInfo.set(42, "Answer to everything"); // Number key

// Get values
console.log(userInfo.get("name")); // Output: Aarav
console.log(userInfo.get(true));   // Output: Active user

// Check if a key exists
console.log(userInfo.has("age"));  // Output: true

// Size of the Map
console.log(userInfo.size);        // Output: 4

// Loop through the Map
for (let [key, value] of userInfo) {
  console.log(`${key} => ${value}`);
}