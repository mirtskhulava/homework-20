function Array(n) {
  let result = [];
  for (let i = 1; i <= n; i++) {
    result.push(i);
  }
  return result;
}

console.log(Array(5)); 

function reverse(arr) {
  let result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

console.log(reverse([1, 2, 3, 4, 5]));

function findMax(arr) {
  let max = arr[0]; 

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log(findMax([2, 6, 4, 3, 7, 5])); 

function countX(arr, x) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === x) {
      count++;
    }
  }

  return count;
}

console.log(countX([1, 2, 2, 2, 2, 3, 3, 3, 4], 2));





function longestWord(arr) {
  let longest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i].length > longest.length) {
      longest = arr[i];
    }
  }

  return longest;
}

