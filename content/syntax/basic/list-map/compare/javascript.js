const nums = [3, 1];
nums.push(2);
nums.sort((a, b) => a - b); // 숫자는 비교 함수가 필요하다
console.log(nums, nums[0], nums.at(-1), nums.length, nums.includes(2));

const ages = new Map([["kim", 20]]);
ages.set("lee", 30);
console.log(ages.get("kim"), ages.get("park"), ages.has("lee"));

const user = { name: "kim" }; // 정해진 속성은 객체로
user.age = 20;
console.log(user.name, user["age"], "email" in user);

const copy = [...nums, 4]; // 펼쳐서 새 배열 만들기
console.log(copy, { ...user, age: 21 });

const count = {};
for (const ch of "hello") count[ch] = (count[ch] ?? 0) + 1; // 개수 세기
console.log(count);
