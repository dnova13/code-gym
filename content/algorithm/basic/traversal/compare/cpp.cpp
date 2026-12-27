#include <iostream>
#include <string>

bool is_palindrome(const std::string& s) {
    int l = 0, r = static_cast<int>(s.size()) - 1;
    while (l < r) { // 양쪽 끝에서 가운데로
        if (s[l++] != s[r--]) return false;
    }
    return true;
}

int main() {
    std::cout << (is_palindrome("racecar") ? "yes" : "no") << "\n";
    std::cout << (is_palindrome("abca") ? "yes" : "no") << "\n";
}
