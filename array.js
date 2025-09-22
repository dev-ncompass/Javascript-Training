const colour = ["red", "black", "blue"];
console.log("Colour at index 0: ", colour.at(-2)); 
colour.push("yellow");
console.log("\nArray before pop: ");
for (let i = 0; i < colour.length; i++) {
  console.log(colour[i]);
}
console.log("\npopped element: ", colour.pop());

console.log("\nArray After pop: ");
for( let i = 0;i < colour.length; i++){
    console.log(colour[i]);
}
