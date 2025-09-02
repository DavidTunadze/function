//
function sumDigits (a) {
    let mini = 0;
    for (let i = 1; i <= a; i++) {
        mini += i;
    }
    return mini;
}
console.log(sumDigits(9));