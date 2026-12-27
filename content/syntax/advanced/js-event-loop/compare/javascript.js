async function task() {
  console.log("2. await 앞은 바로 실행");
  await null;
  console.log("4. await 다음은 마이크로태스크");
}

console.log("1. 시작");
setTimeout(() => console.log("6. 매크로태스크"), 0);
task();
Promise.resolve().then(() => console.log("5. 마이크로태스크"));
console.log("3. 끝");
