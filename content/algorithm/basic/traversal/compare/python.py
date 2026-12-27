def is_palindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:  # 양쪽 끝에서 가운데로. s == s[::-1]로도 된다
        if s[l] != s[r]:
            return False
        l, r = l + 1, r - 1
    return True


print("yes" if is_palindrome("racecar") else "no")
print("yes" if is_palindrome("abca") else "no")
