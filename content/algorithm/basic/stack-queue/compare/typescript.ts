function lastPerson(n: number, k: number): number {
  const line = Array.from({ length: n }, (_, i) => i + 1); // 둥글게 앉아 k번째마다 나간다
  let head = 0; // shift 대신 머리 위치를 옮긴다
  while (line.length - head > 1) {
    for (let i = 1; i < k; i++) line.push(line[head++]); // 맨 뒤로 보낸다
    head++;
  }
  return line[head];
}

console.log(lastPerson(7, 3));
