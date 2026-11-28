function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function countdown() {
  for (let i = 1; i <= 5; i++) {
    await wait(1000);
    console.log(i);
  }
}

countdown();
async function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}
async function safeDivide(a, b) {
  try {
    const result = await divide(a, b);
    console.log("Result:", result);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

safeDivide(10, 2);
safeDivide(10, 0);

async function sequential() {
  const start = Date.now();
  const a = await wait(1000).then(() => "a");
  const b = await wait(1000).then(() => "b");
  const c = await wait(1000).then(() => "c");
  console.log(`Sequential: ${Date.now() - start}ms`, [a, b, c]);
}

async function parallel() {
  const start = Date.now();
  const [a, b, c] = await Promise.all([
    wait(1000).then(() => "a"),
    wait(1000).then(() => "b"),
    wait(1000).then(() => "c"),
  ]);
  console.log(`Parallel: ${Date.now() - start}ms`, [a, b, c]);
}

sequential();
parallel();

async function getValue() {
  return 42;
}

const result = getValue();
console.log(result);              // Promise { 42 }
console.log(result instanceof Promise); // true
getValue().then((v) => console.log(v)); // 42