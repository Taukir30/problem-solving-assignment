const noDupli = arr => {

    let newArr = [];
    
    for( let n of arr ){
        if( !newArr.includes(n) ){
            newArr.push(n);
        }
    }
    return newArr;
}

console.log( noDupli( [2,3,4,2,1,4,2,6,7]))