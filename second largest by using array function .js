function secondLargest(arr) {
  if (arr.length < 2) return null; 
  let largest = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      second = largest;
      largest = arr[i];
    } else if (arr[i] > second && arr[i] !== largest) {
      second = arr[i];
    }
  }

  return second;
}

const arr = [10, 20, 4, 556, 4891, 1, 12, 46];
console.log(secondLargest(arr));
