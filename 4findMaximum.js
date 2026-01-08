const findMax = arr => {
    let max = arr[0];
    for( n of arr ){
        if( n > max ){
            max = n;
        }
    }
    return max;
}


console.log( findMax([10,4,1,20,6,3]) )