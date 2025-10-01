type user = {
    name : String;
    age : number;
    email:string;
    isActive:boolean
}

function createUser(user:user):user{
    return user
}
const use = {
    name:"sam",
    age:25,
    email:"s@s.com",
    isActive:false
}
console.log(createUser(use))