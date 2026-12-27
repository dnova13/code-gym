function failTable(s: string): number[] {
  const fail = [0];
  let k = 0; // 지금 앞부분과 같은 글자 수
  for (let i = 1; i < s.length; i++) {
    while (k > 0 && s[i] !== s[k]) k = fail[k - 1]; // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
    if (s[i] === s[k]) k++;
    fail.push(k); // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
  }
  return fail;
}

const s = "abcabda";
console.log(failTable(s).join(" "));
