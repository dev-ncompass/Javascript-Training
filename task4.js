// 1
const person = {
  name: "Dev",
  greet: function () { // object method
    console.log("Hello, " + this.name);
  },
};
person.greet();

// 2 
const person2 = {
  name: "Kaja",
  greet: () => {
    console.log("Hello, " + this.name);
  },
};
person2.greet();