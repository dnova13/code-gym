#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int unique_run(const std::string& s) {
    // <solve> return -1;
    std::vector<int> last(128, 0); // 글자가 마지막으로 나온 자리 + 1
    int l = 0, best = 0;
    for (int r = 0; r < static_cast<int>(s.size()); r++) {
        int c = s[r];
        l = ⟦std::max⟧(l, last[c]);
        last[c] = ⟦r + 1⟧;
        best = std::max(best, ⟦r - l + 1⟧);
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    std::string s;
    std::cin >> s;
    std::cout << unique_run(s) << "\n";
}
