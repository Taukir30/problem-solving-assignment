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

console.log(isPalindrome('madam'))