type Node = { value: number; left: Node | null; right: Node | null };

/** 넣은 뒤의 맨 위 노드를 돌려준다 */
function insert(node: Node | null, value: number): Node {
  if (node === null) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value); // 작으면 왼쪽
  else node.right = insert(node.right, value); // 크면 오른쪽
  return node;
}

/** 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다 */
function walk(node: Node | null): number[] {
  return node === null ? [] : [...walk(node.left), node.value, ...walk(node.right)];
}

function sortedOrder(a: number[]): number[] {
  let root: Node | null = null;
  for (const x of a) root = insert(root, x);
  return walk(root);
}

const a = [5, 3, 8, 1, 4];
console.log(sortedOrder(a).join(" "));
