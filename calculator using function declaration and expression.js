//function declaration
function calculator (a,b,operator){
    if (operator === "+"){
        return a+b;
    }else if(operator==="-"){
        return a-b;
    }else if(operator==="*"){
        return a*b;
    }else if(operator==="/"){
        return a/b;
    }else {
        return"invalid";
    }
}
console.log(calculator(10,5,"+"));
// function expression
const calculatorr=function(a,b,operator){
    switch(operator){
        case(operator==="+"):return a+b
        case(operator==="-"):return a-b
        case(operator==="*"):return a*b
        case(operator==="/"):return a/b
        case(operator==="%"):return a%b
        case(operator==="**"): return a**b
        default: return "invalid";
    }
}
console.log(calculator(10,5,"*"));