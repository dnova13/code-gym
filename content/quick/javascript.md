```javascript run
// 타입 변환
console.log(Number("42"), Number("abc"), Number("")); // 42 NaN 0
console.log(parseInt("12px", 10), Number.isNaN(NaN));
console.log(["1", "2"].map(Number));                  // map(parseInt)는 안 된다

// 화살표 함수: =>, 중괄호를 쓰면 return 필요
const add = (a, b) => a + b;
const items = [1, 2].map((id) => ({ id }));           // 객체 반환은 괄호로
const sorted = [3, 1, 2].toSorted((a, b) => a - b);   // 비교 함수를 받는다

// 화살표 함수는 바깥의 this를 그대로 쓴다
console.log(add(1, 2), items, sorted);
```

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
