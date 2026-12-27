class SumTree {
  size = 1;
  tree: number[];

  constructor(a: number[]) {
    while (this.size < a.length) this.size *= 2; // n 이상인 2의 거듭제곱
    this.tree = Array(2 * this.size).fill(0);
    a.forEach((x, i) => this.set(i, x));
  }

  set(at: number, value: number): void {
    let i = at + this.size;
    this.tree[i] = value;
    for (i >>= 1; i >= 1; i >>= 1) this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
  }

  sum(from: number, to: number): number { // 양 끝을 포함
    let total = 0;
    for (let l = from + this.size, r = to + this.size + 1; l < r; l >>= 1, r >>= 1) {
      if (l % 2 === 1) total += this.tree[l++];
      if (r % 2 === 1) total += this.tree[--r];
    }
    return total;
  }
}

function sums(a: number[]): number[] {
  const tree = new SumTree(a);
  const before = tree.sum(1, 3);
  tree.set(1, 5);
  return [before, tree.sum(1, 3), tree.sum(0, 1)];
}

console.log(sums([3, 1, 4, 6]).join(" "));
