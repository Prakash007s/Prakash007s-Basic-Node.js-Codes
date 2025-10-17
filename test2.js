// let a = 5, b = 10;

a = a + b;  
b = a - b;  
a = a - b; 

console.log(a, b);

let a = 5, b = 10;

[a, b] = [b, a];

console.log(a, b)