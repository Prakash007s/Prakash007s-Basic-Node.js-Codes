const callcounter = (function () {
    let count = 0;
    return function (){
        count++;
        console.log(`function called ${count} times`);
    };
})();

callcounter();
callcounter();
callcounter();