// Sample 1
function syncExample() {
  console.log(1);
  console.log(2);
  console.log(3);
}

function asyncExample() {
  console.log(1);
  setTimeout(() => console.log(2), 2000);
  console.log(3);
}

syncExample();
asyncExample();


// Sample 3: Synchronous
function sync(){
  console.log(1);
  console.log(2);
}

function async(){
  console.log(1);
  setTimeout(()=>console.log(2),2000);
  console.log(3);
}
sync();
async();

// Sample 2
function syncLetters() {
  console.log("A");
  console.log("B");
  console.log("C");
}

function asyncLetters() {
  console.log("A");
  setTimeout(() => console.log("B"), 2000);
  console.log("C");
}

syncLetters();
asyncLetters();