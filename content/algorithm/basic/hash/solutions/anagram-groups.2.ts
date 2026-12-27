  // 정렬하는 대신 글자마다 센 횟수를 키로 쓴다
  const keys = new Set<string>();
  for (const w of words) {
    const count: number[] = Array(26).fill(0);
    for (const c of w) count[c.charCodeAt(0) - 97]++;
    keys.add(count.join(","));
  }
  return keys.size;
