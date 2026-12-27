function longestGrowth(a: number[]): number {
  const dp: number[] = []; // dp[i]: a[i]로 끝나는 가장 긴 길이
  for (let i = 0; i < a.length; i++) {
    dp[i] = 1; // 나 혼자
    for (let j = 0; j < i; j++) { // 앞에 있는 더 작은 값 뒤에 붙는다
      if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return Math.max(...dp);
}

const a = [3, 1, 4, 1, 5, 9, 2, 6];
console.log(longestGrowth(a));
