#include <iostream>
#include <vector>

std::vector<int> range_sums(const std::vector<int>& a, const std::vector<std::vector<int>>& queries) {
    // <solve> return {};
    std::vector<int> sums(⟦a.size() + 1⟧);
    for (std::size_t i = 0; i < a.size(); i++) sums[i + 1] = ⟦sums[i] + a[i]⟧;
    std::vector<int> answers;
    for (const auto& query : queries) {
        int l = query[0], r = query[1];
        answers.push_back(⟦sums[r] - sums[l - 1]⟧);
    }
    return answers;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::vector<std::vector<int>> queries(q, std::vector<int>(2));
    for (auto& row : queries) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : range_sums(a, queries)) std::cout << x << "\n";
}
