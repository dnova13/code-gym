#include <iostream>
#include <numeric>
#include <vector>

std::vector<int> add_ranges(int n, const std::vector<std::vector<int>>& gifts) {
    // <solve> return {};
    std::vector<int> diff(n + 1); // diff[i]: 바로 앞 칸보다 얼마나 늘었나
    for (const auto& gift : gifts) {
        diff[gift[0] - 1] ⟦+=⟧ gift[2];
        diff[⟦gift[1]⟧] ⟦-=⟧ gift[2]; // 구간이 끝난 다음 칸에서 되돌린다
    }
    std::⟦partial_sum⟧(diff.begin(), diff.end(), diff.begin());
    diff.pop_back();
    return diff;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<std::vector<int>> gifts(q, std::vector<int>(3));
    for (auto& row : gifts) {
        for (int& x : row) std::cin >> x;
    }
    for (int x : add_ranges(n, gifts)) std::cout << x << " ";
    std::cout << "\n";
}
