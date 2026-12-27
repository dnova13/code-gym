const add = (a, b) => a + b;
console.log(add(2, 3));

const nums = [3, 1, 2];
console.log(nums.map((n) => n * 2));
console.log([...nums].sort((a, b) => b - a));

const toItem = (n) => ({ id: n });   // 객체를 반환할 때는 괄호
const withBody = (n) => {            // 중괄호를 쓰면 return이 필요하다
  const doubled = n * 2;
  return doubled + 1;
};
console.log(toItem(1), withBody(2));
