const factorial = n => {
    result = 1;
    for ( let i = 1; i <= n; i++){
        result *= i;
    }
    return result;
}

console.log( factorial(5))