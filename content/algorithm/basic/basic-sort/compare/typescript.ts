function insertionSort(a: number[]): number[] {
  for (let i = 1; i < a.length; i++) {
    const x = a[i]; // 끼울 값
    let j = i - 1;
    while (j >= 0 && a[j] > x) { // 큰 것들을 뒤로 민다
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = x;
  }
  return a;
}

console.log(insertionSort([5, 2, 8, 1]).join(" "));
