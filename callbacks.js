// Sample 1
/*
function fetchData(callback) {
  setTimeout(() => {
    callback("Data loaded");
  }, 2000);
}
  */

fetchData((result) => console.log("Callback 1:", result));

// Sample 2
function getUser(callback) {
  setTimeout(() => {
    callback({ id: 1, name: "Alice" });
  }, 2000);
}

getUser((user) => console.log("Callback 2:", user));

//sample 3
function greet(name, callback){
    console.log("Hello my name is " + name);
    callback();
}
function sayBye(){
    console.log("Good bye");
}
greet ("Dev", sayBye);


function fetchData(callback){
  setTimeout(()=>{callback("Data loaded");},2000);
}

fetchData((result)=>console.log("Data:", result));