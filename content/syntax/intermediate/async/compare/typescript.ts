const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function load(id: number): Promise<number> {
  await sleep(100);
  return id * 10;
}

const [a, b] = await Promise.all([load(1), load(2)]); // 동시에 실행
console.log(a + b);

const results = await Promise.allSettled([load(3), Promise.reject(new Error("실패"))]);
for (const r of results) {
  console.log(r.status === "fulfilled" ? r.value : r.reason.message);
}
export {};
