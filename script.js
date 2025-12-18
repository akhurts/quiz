//task 1
function classifyNumber(n){
    if(n===0){
        console.log("zero")
    }else {
        if (n>0) {
            console.log("positive")
        }else{
        console.log("negative")
    }
    if (n%2===0){
        console.log("even")
    }else{
        console.log("odd")
    }
}
}
classifyNumber(8)
// task n2
function ageGroup(age){
    if (age<0 || age>120) {
        console.log("Invalid age");
    }else if (age<=12){
        console.log("Child")
    }else if(age<=17){
        console.log("Teen")
    }else if (age<=64){
        console.log("Adult")
    }else {
        console.log("Senior")
    }
}
ageGroup(18)
//task 3
function analyzetext(text){
    const totalchar=text.length;
    const vowels="aeiou";
    const totalVowels=text.filter(char=>vowels.includes(char)).length;
    // const  isPalindrome==text
}
function fizzbuzz(n){
    for (let i=1; i<=50; i++)
    if (i%3===0){
        console.log("fizz")
    }else if (i%5===0){
        console.log("Buzz")
    }else if (i%3===0 && i%5===0){
        console.log("Fizzbuzz")
    }else if (isPrime(i)){
        console.log("prime")
    }
    else  (i){
        console.log(i)
    }
}//function  for prime nums
function isPrime(number){
    if (num<=1)  return false;
    for (let i=2;i<=Math.sqrt(num);i++){
        if (num%1===0)  return false;
    }
    return true;
} //

//task5
const user={
    name:"nugo",
    scores:[10,20,30,40]
};
let sum=0;
for (let i=0; i <user.scores.length;i++){
    sum+=user.scores[i];
}
const avgScore=sum/user.scores.length//4
console.log(avgScore)
// console.log(user.scores)


//task 6
    function calc(a, b, type) {
        if (type === "add") {
            return a + b;
        } else if (type === "sub") {
            return a - b;
        } else if (type === "mul") {
            return a * b;
        } else {
            return "Invalid";
        }
    }

const calc=(a,b,type) => {
    const operations={
    add: () => a+b,
    sub: () => a-b,
    mul:() => a*b,
    div:() => a/b
    }
}
console.log(calc(5,6,"add"));
//task7
function  validatePassword(password){
    if (password.length<8 || password.include ("")){
        return  false
    }
    let hasNumber=false;
    let hasUpperCase=false;
    for (let  i=0; i< password.length; i++){
        let char=password[i];
    }

}

