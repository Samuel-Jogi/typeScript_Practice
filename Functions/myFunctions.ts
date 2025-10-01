function addTwo(num1 : number, num2:number):number{
return num2 + num1
}

console.log(addTwo(5,10)) // It throws an error because invalid type string

let loginUser = (name:String, email:String, isLoggedin:boolean):{} => {return {name ,email ,isLoggedin}}

console.log(loginUser("sam","s@s.com",true))