function middle(a) {
  let head = null;
  for (const value of [...a].reverse()) head = { value, next: head }; // 뒤에서부터 잇는다
  let slow = head;
  let fast = head;
  while (fast?.next) { // 토끼는 두 칸, 거북이는 한 칸
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow.value;
}

console.log(middle([1, 2, 3, 4, 5]));
