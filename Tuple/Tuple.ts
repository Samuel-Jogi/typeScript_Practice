/* 
By using union we can insert any data type wherever we want, but what if we want particular order 

to get the particular order or Pattern TUPLE has been introduced

syntax let employee :[String, number, boolean]

TO get the particular pattern, it will restrict the user to enter the data in the specified order
*/

let officer : [string, number, boolean];

officer = ["Samuel Jogi",25,true]

type data = [number, String]

let human : data = [250, "Samuel jogi"]
console.log(human)
/* 
if order is wrong then it throws an error 
*/

