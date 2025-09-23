
let userInfo = new Map();

userInfo.set("name", "Aarav");
userInfo.set("age", 25);
userInfo.set(true, "Active user"); 
userInfo.set(42, "Answer to everything"); 

console.log(userInfo.get("name")); 
console.log(userInfo.get(true));   

console.log(userInfo.has("age"));  

console.log(userInfo.size);        

for (let [key, value] of userInfo) {
  console.log(`${key} => ${value}`);
}