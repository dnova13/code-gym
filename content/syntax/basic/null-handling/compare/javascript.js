const users = {
  1: { name: "kim", address: { city: "서울" } },
  2: { name: "lee" },
};

for (const id of [1, 2, 3]) {
  const city = users[id]?.address?.city ?? "모름"; // 중간에 없으면 바로 undefined
  console.log(id, city);
}

const callback = undefined;
callback?.(); // 함수가 있을 때만 부른다

console.log(null ?? "기본값", 0 ?? "기본값", 0 || "기본값");
