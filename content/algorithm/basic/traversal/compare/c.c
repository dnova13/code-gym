#include <stdbool.h>
#include <stdio.h>
#include <string.h>

bool is_palindrome(const char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) { // 양쪽 끝에서 가운데로
        if (s[l++] != s[r--]) return false;
    }
    return true;
}

int main(void) {
    {
        const char *s = "racecar";
        printf("%s\n", is_palindrome(s) ? "yes" : "no");
    }
    {
        const char *s = "abca";
        printf("%s\n", is_palindrome(s) ? "yes" : "no");
    }
    return 0;
}
