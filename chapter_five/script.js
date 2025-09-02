//All three variants of the softwear function that return the higest number
function theGreatest (a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
const theGreatest_1 = function (a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
const theGreatest_2 = (a, b) => a > b ? a : b;

console.log(theGreatest(9, 10));
console.log(theGreatest_1(9, 6));
console.log(theGreatest_2(8, 6));