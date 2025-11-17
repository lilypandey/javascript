const age =22;

if(age>=18){
    console.log("Yes");
} else{
    console.log('No');
}

//ternary operator
age>=18 ? console.log('Yes') : console.log('No');

const option =4;
switch(option){
    case 1: {
        console.log("Namaste!");
        break;
    }
    case 2: {
        console.log("Hello!");
        break;
    }
    default: console.log('Invalid')
}