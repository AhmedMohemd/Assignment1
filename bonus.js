// function createCounter(init) {
//   let current = init;
//   return {
//     increment: () => {
//       current += 1;
//       return current;
//     },
//     decrement: () => {
//       current -= 1;
//       return current;
//     },
//     reset: () => {
//       current = init;
//       return current;
//     },
//   };
// }
// // Example  1
// const counter1 = createCounter(5);
// console.log(counter1.increment()); // 6
// console.log(counter1.reset()); // 5
// console.log(counter1.decrement()); // 4
// // Example  2
// const counter2 = createCounter(0);
// console.log(counter2.increment()); // 1
// console.log(counter2.increment()); // 2
// console.log(counter2.decrement()); // 1
// console.log(counter2.reset()); // 0
// console.log(counter2.reset()); // 0
