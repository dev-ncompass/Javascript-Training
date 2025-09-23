// Sample 1
const person = {
  name: "Dev",
  greet: function () { // object method
    console.log("Hello, " + this.name);
  },
};
person.greet();

// Sample 2 (Arrow function loses `this`)
const person2 = {
  name: "Kaja",
  greet: () => {
    console.log("Hello, " + this.name); // undefined in arrow
  },
};
person2.greet();