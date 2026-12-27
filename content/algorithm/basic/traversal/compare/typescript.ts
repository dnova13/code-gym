function isPalindrome(s: string): boolean {
  for (let l = 0, r = s.length - 1; l < r; l++, r--) { // 양쪽 끝에서 가운데로
    if (s[l] !== s[r]) return false;
  }
  return true;
}

console.log(isPalindrome("racecar") ? "yes" : "no");
console.log(isPalindrome("abca") ? "yes" : "no");
