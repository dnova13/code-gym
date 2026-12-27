#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int common_length(const std::string& a, const std::string& b) {
    // <solve> return -1;
    std::vector<std::vector<int>> len(a.size() + 1, std::vector<int>(⟦b.size() + 1⟧));
    for (std::size_t i = 1; i <= a.size(); i++) {
        for (std::size_t j = 1; j <= b.size(); j++) {
            len[i][j] = ⟦a[i - 1] == b[j - 1]⟧ ? ⟦len[i - 1][j - 1] + 1⟧
                                               : std::max(⟦len[i - 1][j]⟧, len[i][j - 1]);
        }
    }
    return len[a.size()][b.size()];
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string a;
    std::cin >> a;
    std::string b;
    std::cin >> b;
    std::cout << common_length(a, b) << "\n";
}
