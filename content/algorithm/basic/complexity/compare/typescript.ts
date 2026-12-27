function isPrime(x: number): boolean {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) { // √x까지만 보면 된다
    if (x % d === 0) return false;
  }
  return true;
}

console.log(isPrime(97) ? "yes" : "no");
console.log(isPrime(91) ? "yes" : "no");
