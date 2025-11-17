function sayHello(){
    console.log('Hi Lily!')
}

sayHello();

function add(a,b) {
    console.log(a+b)
}

add(5,10);

function multiply(a,b) {
    //console.log(a*b)
    return a*b;
}

let a = multiply(5,10);
console.log(a); 

//arguments
function addnum() {
    let ans = 0;
    for(let i =0;i<arguments.length;i++){
        ans+=arguments[i];
    }
    return ans;
}

let ans = addnum(1,2,3,4,5,10);
console.log(ans);

//spread operator
function addd(...numbers){
    let ans = 0;
    for(let i=0;i<numbers.length;i++){
        ans+=numbers[i];
    }
    return ans;
}
let an = addd(1,2,3,4,5,10);
console.log(an);