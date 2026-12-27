class TrieNode {
  next = new Map<string, TrieNode>();
  end = false; // 단어가 여기서 끝나나
}

function hasWords(words: string[], asked: string[]): number[] {
  const root = new TrieNode();
  for (const word of words) { // 넣기: 없으면 만들며 내려간다
    let node = root;
    for (const c of word) {
      if (!node.next.has(c)) node.next.set(c, new TrieNode());
      node = node.next.get(c)!;
    }
    node.end = true;
  }
  return asked.map((word) => { // 찾기: 만들지 않고 내려간다
    let node: TrieNode | undefined = root;
    for (const c of word) node = node?.next.get(c);
    return node?.end ? 1 : 0;
  });
}

console.log(hasWords(["to", "tea", "ten"], ["tea", "te", "tent"]).join(" "));
