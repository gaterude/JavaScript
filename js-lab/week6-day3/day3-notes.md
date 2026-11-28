 Week 6 Day 3 — Async/Await Notes

 1. What is async/await?

`async/await` is JavaScript syntax that makes working with Promises easier to read and understand.

 An `async` function always returns a Promise.
 `await` pauses execution inside an async function until a Promise settles.
 `try/catch` handles errors in asynchronous operations.

2. .then() versus async/await

# Using .then()

javascript
wait(1000).then(() => {
  console.log("Finished waiting");
});


# Using async/await

javascript
async function example() {
  await wait(1000);
  console.log("Finished waiting");
}

example();


Both `.then()` and `async/await` are used to handle Promises in JavaScript. The `.then()` method uses callbacks to specify what happens after a Promise is resolved. Async/await allows us to write asynchronous code in a style that looks more like synchronous code. I find async/await easier to read when handling several asynchronous operations. Both approaches can handle errors, although async/await commonly uses try/catch while `.then()` can use `.catch()`.

# 3. Sequential versus parallel execution

Sequential execution waits for each operation before starting the next one.

Parallel execution uses `Promise.all()` to run independent operations concurrently.

# 4. Error handling

Use `try/catch` inside async functions to handle rejected Promises.

# 5. Key takeaway

Async/await improves readability, but it does not automatically make asynchronous operations run in parallel. Use `Promise.all()` when independent operations can run concurrently.