for(let i=1;i<=10;i++){
    console.log('lily'+i);
}

let ip=0;
let house=100;
while(ip!=house){
    ip++;
    console.log('step taken ' + ip);
}

do{
    ip++;
    console.log('step taken ' +ip);
}
while(ip<=house)


//guess the number
let number = 40;
let guess = 0;

do{
    guess = parseInt(prompt('Guess the number'));
    if(guess==number){
        alert('winner');
        break;
    }
} while(guess!=0)