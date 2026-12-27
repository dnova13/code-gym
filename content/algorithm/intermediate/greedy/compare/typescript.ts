function coins(amount: number, unit: number[]): number[] {
  const picked: number[] = [];
  for (const u of unit) { // 큰 것부터
    for (; amount >= u; amount -= u) picked.push(u);
  }
  return picked;
}

console.log(coins(780, [500, 100, 50, 10]).join(" "));
