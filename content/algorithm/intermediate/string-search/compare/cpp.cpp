#include <iostream>
#include <string>
#include <vector>

std::vector<int> fail_table(const std::string& s) {
    std::vector<int> fail(s.size());
    int k = 0; // 지금 앞부분과 같은 글자 수
    for (size_t i = 1; i < s.size(); i++) {
        while (k > 0 && s[i] != s[k]) k = fail[k - 1]; // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
        if (s[i] == s[k]) k++;
        fail[i] = k; // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    }
    return fail;
}

int main() {
    std::string s = "abcabda";
    for (int x : fail_table(s)) std::cout << x << " ";
    std::cout << "\n";
}
