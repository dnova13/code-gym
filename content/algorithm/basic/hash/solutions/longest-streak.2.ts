  // 정렬해서 앞의 날과 이어지는지 본다
  days.sort((a, b) => a - b);
  let best = 1;
  let length = 1;
  for (let i = 1; i < days.length; i++) {
    if (days[i] === days[i - 1]) continue;
    length = days[i] === days[i - 1] + 1 ? length + 1 : 1;
    best = Math.max(best, length);
  }
  return best;
