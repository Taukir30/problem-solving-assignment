// problem 1- string reverse---------------
let stringReverse = str => {

    let arr = [];

    for (let i = str.length - 1; i >= 0; i--) {
        arr.push(str[i]);
    }

    return arr.join('');
};

// problem 2- vowel count-----------------
const vowelCounting = str => {
    const vowels = ["a", "e", "i", "o", "u"];
    let vowelCount = 0;
    
    for (let i = 0; i < str.length; i++ ){
        if( vowels.includes( str[i].toLowerCase() )){
            vowelCount++
        }
    }
    
    return vowelCount;
}

// problem 3- palindrome-----------------
const isPalindrome = str => {

    let arr = [];
    for (let i = str.length - 1; i >= 0; i--) {
        arr.push(str[i]);
    }

    const newStr =  arr.join('');

    if( str == newStr ) {
        return true;
    }else{
        return false;
    }
}

// problem 4- find maximum-----------------
const findMax = arr => {
    let max = arr[0];
    for( n of arr ){
        if( n > max ){
            max = n;
        }
    }
    return max;
}

// problem 5- remove duplicate-----------------
const noDupli = arr => {

    let newArr = [];
    
    for( let n of arr ){
        if( !newArr.includes(n) ){
            newArr.push(n);
        }
    }
    return newArr;
}

// problem 6- sum-----------------
const sum = arr => {
    let total = 0;
    for( let n of arr ){
        total += n;
    }
    return total;
}

// problem 7- find even-----------------
const findEven = arr => {
    let newArr = arr.filter( item => item%2 === 0 );
    return newArr;
}

// problem 8- capitalize words -----------------
const capitalize = str => {
    let result = [];
    let words = str.split(" ");
    for( let word of words ){
        let capitalized = word[0].toUpperCase() + word.slice(1);
        result.push(capitalized);
    }
    return result.join(" ");
}

// problem 9- find factorial-----------------
const factorial = n => {
    result = 1;
    for ( let i = 1; i <= n; i++){
        result *= i;
    }
    return result;
}

// problem 10- ping pong -----------------
const pingPong = () => {
    for( let i=1; i<=20; i++){
        if( i%3==0 && i%5==0 ){
            console.log('PingPong');
        }else if( i%3==0 ){
            console.log('Ping');
        }else if( i%5==0 ){
            console.log('Pong');
        }else{
            console.log(i);            
        }
    }
}
