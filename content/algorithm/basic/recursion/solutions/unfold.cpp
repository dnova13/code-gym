#include <iostream>
#include <string>

// <solve> std::string unfold(const std::string& s) {
// <solve>     return "";
// <solve> }
std::string read(const std::string& s, std::size_t& at) { // at은 모든 호출이 함께 쓰는 위치
    std::string out;
    int count = 0;
    while (at < s.size() && s[at] != ⟦']'⟧) {
        char c = s[at++];
        if (c >= '0' && c <= '9') count = ⟦count * 10⟧ + (c - '0');
        else if (c == '[') {
            std::string inner = ⟦read(s, at)⟧;
            for (int i = 0; i < count; i++) out += inner;
            at++; // 닫는 괄호를 건너뛴다
            count = ⟦0⟧;
        } else out += c;
    }
    return out;
}

std::string unfold(const std::string& s) {
    std::size_t at = 0;
    return read(s, at);
}
// <end>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    std::cout << unfold(s) << "\n";
}
