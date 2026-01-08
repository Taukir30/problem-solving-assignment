const capitalize = str => {
    let result = [];
    let words = str.split(" ");
    for( let word of words ){
        let capitalized = word[0].toUpperCase() + word.slice(1);
        result.push(capitalized);
    }
    return result.join(" ");
}

console.log( capitalize("welcome to Bangladesh"))