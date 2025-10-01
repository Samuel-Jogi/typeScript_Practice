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
var direction;
(function (direction) {
    direction[direction["up"] = 0] = "up";
    direction[direction["down"] = 1] = "down";
    direction[direction["right"] = 2] = "right";
    direction[direction["left"] = 3] = "left";
})(direction || (direction = {}));
var first = direction.up;
console.log(direction.down);
// custom enum
var places;
(function (places) {
    places[places["right"] = 1] = "right";
    places[places["down"] = 0] = "down";
    places[places["up"] = 2] = "up";
})(places || (places = {}));
console.log(places.down);
// enum with strings
var roles;
(function (roles) {
    roles["admin"] = "ADMIN";
    roles["user"] = "USER";
    roles["Guest"] = "GUEST";
})(roles || (roles = {}));
console.log(roles.admin);
