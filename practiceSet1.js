const genNum = ()=>{
let number = Math.floor(Math.random()*100);
console.log(number);
return number;
}

const checkNum = (enterNum , number)=>{ 
   if(enterNum == number){
        console.log(`you entered the right number in ${chances} turns  = ${enterNum}`);
        score = score - chances;
        console.log(`your score is ${score}/100`);
        return;
    }else if(enterNum < number){
        console.log(`you entered number is less than guesssed one `);
        console.log("try again");
        chances++;
        result();
    }else if(enterNum > number){
        console.log(`you entered number is greater than guesssed one `);
        console.log("try again");
        chances++;
        result();
    }
}

const result = ()=>{
 let enterNum = prompt("guess the number again");
 checkNum(enterNum,number);
 return;
}

let number = genNum();
let chances = 0;
let score = 100;
let enterNum;
setTimeout(()=>{
enterNum = prompt("guess the number");
checkNum(enterNum,number);
},5000)




