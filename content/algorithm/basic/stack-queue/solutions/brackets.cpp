#include <iostream>
#include <stack>
#include <string>

bool is_valid(const std::string& s) {
    // <solve> return false;
    std::stack<char> waiting; // 기다리는 닫는 괄호
    for (char c : s) {
        if (c == '(') waiting.⟦push⟧(')');
        else if (c == '[') waiting.push(']');
        else if (c == '{') waiting.push('}');
        else if (waiting.empty() || waiting.⟦top()⟧ != c) return false;
        else waiting.⟦pop()⟧;
    }
    return waiting.⟦empty()⟧;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    std::cout << (is_valid(s) ? "yes" : "no") << "\n";
}
