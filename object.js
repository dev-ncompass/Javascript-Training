
let dev ={
    comp:"heh"
};
let person = {name: "Dev",
    
    age: 21,
    isStudent: false,
    uiui: dev,
    greet: function(n="hy "){
        console.log(`${n} my name is " + ${this.name}`);
    }
};
{
    
}
person.greet("hello");
console.log("Age: ", person.age); //person[age]=person[age]+1;
console.log("Is a student: ", person.isStudent);

console.log(person.uiui.comp);