function inorder(tree) {
  const out = [];
  function visit(node) {
    if (node === -1) return;
    const [left, right] = tree[node];
    visit(left);
    out.push(node); // 이 줄이 맨 위면 전위, 맨 아래면 후위
    visit(right);
  }
  visit(0);
  return out;
}

console.log(inorder([[1, 2], [3, 4], [-1, -1], [-1, -1], [-1, -1]]).join(" "));
