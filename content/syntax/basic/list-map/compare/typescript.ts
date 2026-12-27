const nums: number[] = [3, 1];
nums.push(2);
nums.sort((a, b) => a - b); // 숫자는 비교 함수가 필요하다
console.log(nums, nums[0], nums.at(-1), nums.length, nums.includes(2));

const ages = new Map<string, number>([["kim", 20]]);
ages.set("lee", 30);
console.log(ages.get("kim"), ages.get("park"), ages.get("park") ?? 0);

for (const [name, age] of ages) console.log(name, age);

const copy = [...nums, 4]; // 펼쳐서 새 배열 만들기
console.log(copy);

const count: Record<string, number> = {};
for (const ch of "hello") count[ch] = (count[ch] ?? 0) + 1; // 개수 세기
console.log(count);
