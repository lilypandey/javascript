//Higher Order functions: which take functions as arguments
//A callback function is passed as an argument


//Arrays
const students = [1,1,2,3];
students[1] = 6;
console.log(students.length);
students.push(8);

const array = [1,true,'Lily'];
array.push({lastname:'Pandey'});
console.log(array.indexOf('Lily'));
students.pop();
students.reverse();

//Arrays - higher order functions

function print(a){
    console.log(a);
}
function double(n){
    return n*2;
}
students.forEach(print);
students.forEach((val) => console.log(val));
students.map((val) => console.log(val)); //creates new array
let new_arr = students.forEach(double);
console.log(new_arr);

//find
//findIndex
//includes
//filters
//slice
//splice

