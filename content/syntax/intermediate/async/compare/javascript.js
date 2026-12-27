const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function load(id) {
  await sleep(100);
  return id * 10;
}

const [a, b] = await Promise.all([load(1), load(2)]); // 동시에 실행
console.log(a + b);

try {
  await Promise.reject(new Error("실패"));
} catch (error) {
  console.log(error.message);
}
