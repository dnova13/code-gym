def fail_table(s: str) -> list[int]:
    fail, k = [0], 0  # k: 지금 앞부분과 같은 글자 수
    for c in s[1:]:
        while k > 0 and c != s[k]:
            k = fail[k - 1]  # 어긋나면 처음이 아니라 여기부터 다시 맞춘다
        if c == s[k]:
            k += 1
        fail.append(k)  # 여기까지에서 앞과 뒤가 같은 가장 긴 길이
    return fail


s = "abcabda"
print(*fail_table(s))
