function addTwo(num1, num2) {
    return num2 + num1;
}
console.log(addTwo(5, 10)); // It throws an error because invalid type string
var loginUser = function (name, email, isLoggedin) { return { name: name, email: email, isLoggedin: isLoggedin }; };
console.log(loginUser("sam", "s@s.com", true));
