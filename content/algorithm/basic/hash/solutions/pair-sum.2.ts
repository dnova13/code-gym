  // 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
  const counts = new Map<number, number>();
  for (const x of a) counts.set(x, (counts.get(x) ?? 0) + 1);
  let pairs = 0;
  for (const x of a) {
    pairs += counts.get(target - x) ?? 0;
    if (x * 2 === target) pairs--; // 자기 자신은 짝이 아니다
  }
  return pairs / 2;
