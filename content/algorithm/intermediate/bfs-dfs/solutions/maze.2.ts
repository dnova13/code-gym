  // 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
  const seen = Array.from({ length: h }, () => Array<boolean>(w).fill(false));
  seen[0][0] = true;
  let now = [[0, 0]];
  for (let steps = 0; now.length > 0; steps++) {
    if (seen[h - 1][w - 1]) return steps;
    const after: number[][] = [];
    for (const [y, x] of now) {
      for (const [ny, nx] of [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]]) {
        if (ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] === 1 || seen[ny][nx]) continue;
        seen[ny][nx] = true;
        after.push([ny, nx]);
      }
    }
    now = after;
  }
  return -1;
