// enumeration are constants of either strings or numbers

/* 
numeric enumeration

enum direction{
up, == 0
down, == 1
left, == 2
right == 3
}

if u dont assign any value, then it will give the default values which starts from 0 and remaining will get 1,2,3,4.....


*/

enum direction {
    up,
    down,
    right,
    left
}

let first = direction.up
console.log(direction.down)

// custom enum

enum places {
    right = 1,
    down = 0,
    up = 2
}

console.log(places.down)

// enum with strings

enum roles {
    admin = "ADMIN",
    user = "USER",
    Guest = "GUEST",
}
console.log(roles.admin)