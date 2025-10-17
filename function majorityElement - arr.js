function majorityElement(arr){
    let n = arr.length;
    for(let i=0;i<n;i++){
        let count=0;
        for(j=0;j<n;j++){
            if(arr[i]===arr[j])
                count++;
        }
        if(count>n/2){
            return arr[i];
        }
    }
    return -1;
