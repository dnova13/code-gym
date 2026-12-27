import sys


def fail_table(s: str) -> list[int]:
    """fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이"""
    fail, k = [0], 0
    for c in s[1:]:
        while k > 0 and c != s[k]:
            k = fail[k - 1]
        if c == s[k]:
            k += 1
        fail.append(k)
    return fail


def count_word(text: str, word: str) -> int:
    # <solve> return -1
    fail = fail_table(word)
    k = count = 0  # k: 지금까지 맞은 글자 수
    for c in text:
        while k > 0 and ⟦c != word[k]⟧:
            k = ⟦fail[k - 1]⟧  # text는 되돌아가지 않고 word만 당긴다
        if c == word[k]:
            k += 1
        if ⟦k == len(word)⟧:
            count += 1
            k = ⟦fail[k - 1]⟧  # 겹쳐서 나오는 것도 찾으려고 이어 간다
    return count
    # <end>


data = iter(sys.stdin.read().split())
text = next(data)
word = next(data)
print(count_word(text, word))
