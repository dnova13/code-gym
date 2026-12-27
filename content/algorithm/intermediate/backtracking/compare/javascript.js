function combinations(n, k) {
  const out = [];
  const picked = [];
  function pick(start) {
    if (picked.length === k) {
      out.push(picked.join(""));
      return;
    }
    for (let x = start; x <= n; x++) {
      picked.push(x); // 넣기
      pick(x + 1); // 뒤에 있는 것만 후보로
      picked.pop(); // 되돌리기
    }
  }
  pick(1);
  return out;
}

console.log(combinations(4, 2).join(" "));
