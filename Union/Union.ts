let user : String | number = 24

user = "Samuel Jogi"

console.log(user)

type User = {
    name:String;
    id:number
}

type Admin = {
    userName :String;
    id :number
}

let employee : User | Admin = {name:"Samuel", id:2204967}
console.log(employee)
employee = {userName:"Sam",id:2204967}
console.log(employee)