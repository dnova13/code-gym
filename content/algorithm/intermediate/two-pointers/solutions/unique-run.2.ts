  // 구간에 든 글자를 집합에 담고, 겹치면 왼쪽부터 뺀다
  const seen = new Set<string>();
  let l = 0;
  let best = 0;
  for (let r = 0; r < s.length; r++) {
    while (seen.has(s[r])) seen.delete(s[l++]);
    seen.add(s[r]);
    best = Math.max(best, r - l + 1);
  }
  return best;
