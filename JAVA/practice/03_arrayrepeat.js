let numbers = [] 
for (let i = 1; i <= 100; i++) {
    numbers.push(i);
}
console.log(numbers)

// 방법1. for문 사용
// let sum1 = 0
// for (let i = 1; i <= 100; i++) {
//     sum1 += i
// }
// console.log(sum1)

// 방법2. for...of 문 사용
// let sum2 = 0
// for (let i of numbers) {
//     sum2 += i;
// }
// console.log(sum2)

// 방법3. forEach 사용
let sum3 = 0
numbers.forEach((num) => {sum3 += num;})
console.log(sum3)