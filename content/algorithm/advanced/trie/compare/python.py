def has_words(words: list[str], asked: list[str]) -> list[int]:
    root = {}  # 딕셔너리 안에 딕셔너리. 클래스를 만들지 않아도 된다
    for word in words:  # 넣기: 없으면 만들며 내려간다
        node = root
        for c in word:
            node = node.setdefault(c, {})
        node["end"] = True  # 단어가 여기서 끝난다

    def has(word: str) -> bool:  # 찾기: 만들지 않고 내려간다
        node = root
        for c in word:
            if c not in node:
                return False
            node = node[c]
        return "end" in node

    return [int(has(word)) for word in asked]


print(*has_words(["to", "tea", "ten"], ["tea", "te", "tent"]))
