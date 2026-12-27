#include <iostream>
#include <string>

std::string compress(const std::string& s) {
    // <solve> return "";
    std::string out;
    for (std::size_t i = 0; i < s.size();) {
        std::size_t j = i;
        while (⟦j < s.size() && s[j] == s[i]⟧) j++;
        out += s[i];
        if (⟦j - i⟧ > 1) out += std::to_string(j - i);
        ⟦i = j⟧;
    }
    return out;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    std::cout << compress(s) << "\n";
}
