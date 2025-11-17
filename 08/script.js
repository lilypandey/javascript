//Arrrow functions

//1. Syntax
const sayHello = () => {
    console.log("Hello");
};
sayHello();

const add = (a,b) => {
    return a+b;
};

console.log(add(3,2));

const addv = (a,b) => a+b;
console.log(addv(3,2));

//2. 'arguments' keyword
//Not available in arrow function

const addnum = (...numbers) => {
    let ans = 0;
    for(let i=0;i<numbers.length;i++){
        ans+=numbers[i];
    }
    return ans;
};

console.log(addnum(1,2,3,4));

//3. Hoisting
//Does not work in arrow functions
sayHi()

function sayHi(){
    console.log('hello');
}

//4. This Keyword
const obj = {
    value:20,
    myFunction: function () {
        console.log(this.value);
    }
};

obj.myFunction();

