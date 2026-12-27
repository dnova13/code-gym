const discount = (percent) => (price) => (price * (100 - percent)) / 100;

function counter() {
  let count = 0;
  return () => ++count; // 바깥 변수를 바꾼다
}

const sale = discount(10);
console.log(sale(1000), sale(500));

const a = counter();
const b = counter(); // 서로 다른 count
a();
console.log(a(), b());

const wrong = [];
for (var i = 0; i < 3; i++) wrong.push(() => i); // var: i가 하나뿐이다
const right = [];
for (let j = 0; j < 3; j++) right.push(() => j); // let: 돌 때마다 새 j
console.log(wrong.map((f) => f()), right.map((f) => f()));
