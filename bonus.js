/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
let createCounter = function (init) {
  let num = init;

  function increment() {
    return ++num;
  }
  function decrement() {
    return --num;
  }
  function reset() {
    num = init;
    return num;
  }

  return {
    increment,
    decrement,
    reset,
  };
};

const counter = createCounter(5);
console.log(counter.increment()); // 6
console.log(counter.reset()); // 5
console.log(counter.decrement()); // 4
