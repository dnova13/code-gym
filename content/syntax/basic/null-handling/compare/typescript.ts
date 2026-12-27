interface User {
  name: string;
  address?: { city: string }; // 없을 수도 있는 속성
}

function find(id: number): User | undefined {
  const users: Record<number, User> = {
    1: { name: "kim", address: { city: "서울" } },
    2: { name: "lee" },
  };
  return users[id];
}

for (const id of [1, 2, 3]) {
  const city = find(id)?.address?.city ?? "모름"; // 중간에 없으면 바로 undefined
  console.log(id, city);
}

const user = find(1);
if (user) console.log(user.name); // 확인하면 User로 좁혀진다
