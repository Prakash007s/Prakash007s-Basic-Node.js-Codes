var a=49
if(a<=1){
    console.log("not a prime")

}
else{
  for (let i = 2; i <= Math.sqrt(a); i++){
    if(a % i === 0){
        console.log("not a prime")
    }
    else{
        console.log("prime")
    }       
}
}