let str1 = 2
let str2 = 3 
let str3 = str1 + str2
console.log(str3);

console.log(1 + 2); //its normal 
console.log("1" + 2);
console.log(1 + "2");
console.log("1" + "2");
console.log("1" + 2 + "2");
console.log(1 + 2 + "2");

console.log(+true);
console.log(+"");

let GameCounter = 101;
GameCounter++;
console.log(GameCounter);

let GameCounter2 = 100;
++GameCounter2;
console.log(++GameCounter2);

console.log("Consversions of Datatypes");

console.log(2 > 1);
console.log(2 >= 1);
console.log(2 < 1);
console.log(2 != 1);
console.log(2 == 1);

console.log("Tricky COnversions");

console.log("2" > 1);
console.log("02" >= 1);
console.log("2" > "1");

// JavaScript rule:
// -If one operand is a number and the other is a string, JavaScript generally converts the string to a number for relational comparison.
// - If both operands are strings, JavaScript compares them lexicographically, not numerically.

console.log("comparison wtih null");

console.log(null > 0);
console.log(null < 1);
console.log(null >= 0);
console.log(null == 0);
// the reason is that an equality check == and operator > < >= <= work differently.
// comparisons covert null to a number, treating it as 0;
//That's why (3) null >=0 and (1) null > 0 is false;


console.log("comparison wtih undefined");
console.log(undefined > 0);
console.log(undefined < 0);
console.log(undefined == 0);
console.log(undefined == null);


// === (compares data type)
console.log(undefined === null);
console.log("2" === 2);











