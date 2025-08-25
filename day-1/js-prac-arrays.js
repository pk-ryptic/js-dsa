const arr = [9,8,3,7];

function squareArray(array) {
    let newArray = array.map(num => num*num);
    return newArray.sort((a,b) => a-b);
}

console.log(squareArray(arr));

/// or 

function sortedSquaredArray(array){
    let newArray = new Array(array.length).fill(0);
    for(let i=0; i<array.length; i++){
        newArray[i] = array[i]*array[i];
    }
    newArray.sort((a,b) => a-b);
    return newArray;
}

console.log(sortedSquaredArray(arr));