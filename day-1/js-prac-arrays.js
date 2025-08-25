const arr = [9,8,3,7];

function squareArray(array) {
    let newArray = array.map(num => num*num);
    return newArray.sort((a,b) => a-b);
}

console.log(squareArray(arr));