// swap variables 2 methods

let temp = null

let var1= "ashesh"
let var2 = "jyoti"


// 1. using temp variable
// console.log("The name is..",var1,var2)

// temp = var1
// var1=var2
// var2=temp
// console.log("The name is..",var1,var2)


// 2. using destructuring concept
console.log("The name is..",var1,var2);

[var1,var2] = [var2, var1];
console.log("The name is..",var1,var2)


