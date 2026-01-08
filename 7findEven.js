const findEven = arr => {
    let newArr = arr.filter( item => item%2 === 0 );
    return newArr;
}

console.log( findEven([5,3,2,4,6,8]))