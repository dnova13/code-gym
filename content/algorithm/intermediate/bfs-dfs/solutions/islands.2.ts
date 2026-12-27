  // BFS로 땅을 하나씩 넓혀 간다
  let count = 0;
  for (let sy = 0; sy < h; sy++) {
    for (let sx = 0; sx < w; sx++) {
      if (g[sy][sx] === 0) continue;
      count++;
      g[sy][sx] = 0;
      const queue = [[sy, sx]];
      for (const [y, x] of queue) { // 도는 동안 뒤에 붙는 것도 이어서 돈다
        for (const [ny, nx] of [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]]) {
          if (ny < 0 || ny >= h || nx < 0 || nx >= w || g[ny][nx] === 0) continue;
          g[ny][nx] = 0;
          queue.push([ny, nx]);
        }
      }
    }
  }
  return count;
