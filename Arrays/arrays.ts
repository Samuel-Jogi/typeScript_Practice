
// one way of declaring an array
const array:number[] = [];
array.push(75)

// another way of declaring an array.
const heros: Array<String> = []
heros.push("MaheshBabu")
console.log(heros)
console.log(array)

type users = {
    hero : string;
    isActive:boolean;
}

const allUsers : users[][] = [[]];

// syntax for nested Arrays
const id : number[][] = [
    [255,264,214]
]
console.log(id)
// syntax for an array to have the multiple datatypes in a single array...
let data1 : (String|number)[] = [1,5,4,7,8,"Samuel Jogi"]
console.log(data1)

let data2  :Array<string | number|boolean> = [5,4,7,8,"CheryArun",true]
console.log(data2)

// for constants ==> where the value never changes 

let pi : 90 = 90; // here except 90 we cannot assign any other value to the pi

// use case 2
// except below these three cases you cannot assign any other value

let seatAllotment : "asile" | "window" | "middle" = "asile"

seatAllotment = "middle"
console.log(seatAllotment)