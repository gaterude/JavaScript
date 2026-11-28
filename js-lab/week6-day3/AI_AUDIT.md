# AI Audit — Week 6 Day 3: Async/Await

## 1. Original AI Assistance

AI assistance was used to help implement and understand the async/await exercises. This included the asynchronous countdown, safe division using try/catch, sequential and parallel execution, and demonstrating that async functions return Promises.

## 2. Learning and Implementation

AI assistance during the assignment was used for:

- Explaining how async functions and the await keyword work.
- Implementing a delay utility using setTimeout and Promises.
- Understanding asynchronous error handling using try/catch.
- Comparing sequential execution with parallel execution using Promise.all().
- Understanding why an async function always returns a Promise.
- Identifying and correcting a syntax error during implementation.

## 3. Testing Results

The implementation was tested using Node.js.

The following behaviours were observed:

- The countdown printed numbers from 1 to 5 with a one-second delay.
- Successful division of 10 by 2 returned 5.
- Division by zero produced an error handled using try/catch.
- Sequential execution of three asynchronous operations took approximately 3029ms.
- Parallel execution using Promise.all() took approximately 1002ms.
- An async function returning 42 produced a Promise.
- The instanceof Promise check returned true.
- Using .then() successfully retrieved the resolved value of 42.

## 4. Learning Outcomes

Through this assignment, I improved my understanding of:

- Writing asynchronous functions using async/await.
- Waiting for Promises using await.
- Handling asynchronous errors using try/catch.
- Understanding the difference between sequential and parallel execution.
- Using Promise.all() for concurrent operations.
- Understanding that async functions always return Promises.

## 5. References

The following MDN resources were used:

1. Async functions: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
2. Await: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
3. Promise: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
4. Promise.all(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all
5. Using Promises: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises