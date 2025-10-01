interface typeUser {
    name : String,
    activity : boolean
}

interface typeUser {
    role : string
}

interface admin extends typeUser {
    company : string
}

let date3:admin = {name:"Damue", company:"tcs", activity:true, role:"gurest"}
console.log(date3)