type Node = { value: number; next: Node | null };

function middle(a: number[]): number {
  let head: Node | null = null;
  for (const value of [...a].reverse()) head = { value, next: head }; // 뒤에서부터 잇는다
  let slow = head as Node | null;
  let fast = head as Node | null;
  while (fast?.next) { // 토끼는 두 칸, 거북이는 한 칸
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow!.value;
}

console.log(middle([1, 2, 3, 4, 5]));
