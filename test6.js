function countvowels(word){
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for(let char of word){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}
console.log(countvowels("hello"));
console.log(countvowels("javascript"));



or

function countvowels(srt){
    return structuredClone.match(/ [aeiou]/gi)?.lenght ||0;
}
console.log(countvowels("NIT COLLEGE"));