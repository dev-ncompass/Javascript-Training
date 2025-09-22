
let fruits = new Set();

fruits.add("apple");
fruits.add("banana");
fruits.add("orange");
fruits.add("apple"); 
console.log(fruits.has("banana")); 
console.log(fruits.size); 
for (let fruit of fruits) {
  console.log(fruit);
}
fruits.forEach(v=>console.log(v));
console.log(typeof fruits.has("banana"))

let a=[...fruits];
console.log(a);