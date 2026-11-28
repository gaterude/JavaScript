# Week 6 Day 2: Promises

## 1. What is a Promise?

A Promise is an object that represents an operation that may finish successfully or fail later.

It has three states:
 Pending
 Fulfilled
Rejected 

## 2. wait() Function

I used a Promise with `setTimeout()` to create a delay.

The time is passed in milliseconds. For example, `wait(1000)` waits for one second before resolving.

## 3. Promise Chaining

Promise chaining allows us to run asynchronous operations one after another.

I used `.then()` to print numbers from 1 to 5, with a one-second delay between them.

Returning the next Promise is important because it makes the following `.then()` wait.

## 4. Error Handling

I created a division function that returns a Promise.

When the second number is zero, the Promise rejects with an error. Otherwise, it resolves with the division result.

I used `.catch()` to handle the error.

## 5. Promise.all() and Promise.race()

`Promise.all()` waits for all promises to fulfil. If one rejects, the whole operation rejects.

`Promise.race()` returns the result of whichever Promise settles first.

In my test, the first Promise returned "one".

## 6. Promise.allSettled()

This method waits for all promises to finish, even if some fail.

In my test, two promises were fulfilled and one was rejected. All three outcomes were reported.

Unlike `Promise.all()`, it does not reject just because one promise fails.

## 7. Conclusion

I learned how to create Promises, chain them, handle errors and work with multiple Promises.

I also learned when to use `Promise.all()`, `Promise.race()` and `Promise.allSettled()`.

## References

- MDN Promise: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
- MDN Using Promises: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises