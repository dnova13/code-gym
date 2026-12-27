#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_set>
#include <vector>

int count_groups(const std::vector<std::string>& words) {
    // <solve> return -1;
    std::⟦unordered_set⟧<std::string> keys;
    for (std::string w : words) {
        ⟦std::sort⟧(w.begin(), w.end());
        keys.⟦insert⟧(w);
    }
    return static_cast<int>(keys.size());
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::string> words(n);
    for (auto& x : words) std::cin >> x;
    std::cout << count_groups(words) << "\n";
}
