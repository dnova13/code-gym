#include <iostream>
#include <unordered_map>
#include <vector>

long long count_pairs(int target, const std::vector<int>& a) {
    // <solve> return -1;
    std::⟦unordered_map⟧<int, int> seen;
    long long count = 0;
    for (int x : a) {
        auto it = seen.⟦find⟧(⟦target - x⟧);
        if (it != seen.end()) count += it->second;
        seen[x]++;
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int target;
    std::cin >> target;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << count_pairs(target, a) << "\n";
}
