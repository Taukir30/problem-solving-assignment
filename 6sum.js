const sum = arr => {
    let total = 0;
    for( let n of arr ){
        total += n;
    }
    return total;
}

console.log( sum([2,3,4,3] ))