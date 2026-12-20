function math(){
    console.log("ami Math")
}

math()

let x = ["Mohammod", "Farhad"];
console.log(x);

let teamMember = {
    name:"farhad",
    age:17,
    area:"dhaka"
}
console.log(teamMember);

function info(name, age){
    console.log(`My name is ${name} and my age is ${age}`)
}
info("farhad",17)

let num = [10,20,30,40,50,60];
num.push(70)
console.log(num);

for(let i = 1; i <= 10; i++){
    console.log(`23 X ${i} = ${23*i}`);
}
num.map((item)=>{
    console.log(item);
});