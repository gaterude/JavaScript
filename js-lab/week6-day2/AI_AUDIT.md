# AI Audit — Week 6 Day 2: Promises

## 1. Original AI Assistance

AI was used to generate the original implementation for Tasks 1–5. This included the `wait()` function, Promise chaining, division error handling, `Promise.all()`, `Promise.race()`, and `Promise.allSettled()`.

## 2. Resubmission and Learning

During the resubmission, I reviewed the Promise concepts using MDN documentation and rewrote the implementation in a new `promises.js` file.

AI assistance during the revision was used for:

- Explaining Promise states and behaviour.
- Clarifying the differences between `Promise.all()` and `Promise.allSettled()`.
- Explaining how returning a Promise inside `.then()` controls execution order.
- Reviewing the implementation and helping interpret test results.

## 3. Testing Results

The implementation was tested using Node.js.

The following behaviours were observed:

- The `wait()` utility resolved after the specified delay.
- The Promise chain printed numbers from 1 to 5 in order.
- Successful division returned the expected result.
- Division by zero produced a rejection handled by `.catch()`.
- `Promise.race()` returned the first Promise to settle.
- `Promise.all()` rejected when one of its Promises rejected.
- `Promise.allSettled()` reported the outcomes of all three Promises.

## 4. Learning Outcomes

Through this assignment, I improved my understanding of:

- Creating and resolving Promises.
- Handling rejected Promises.
- Chaining asynchronous operations.
- Managing multiple Promises concurrently.
- Understanding the differences between `Promise.all()`, `Promise.race()`, and `Promise.allSettled()`.

## 5. References

The following MDN resources were used:

1. [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
2. [Using Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
3. [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
4. [Promise.race()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
5. [Promise.allSettled()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)