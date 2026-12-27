#include <algorithm>
#include <iostream>
#include <vector>

int pack(int limit, const std::vector<std::vector<int>>& items) {
    // <solve> return -1;
    std::vector<int> best(limit + 1); // best[w]: 무게 w까지 담을 때의 가장 큰 가치
    for (const auto& item : items) {
        int weight = item[0], value = item[1];
        for (int w = ⟦limit⟧; w >= weight; ⟦w--⟧) { // 큰 쪽부터 채워야 한 번만 담는다
            best[w] = std::max(⟦best[w]⟧, ⟦best[w - weight] + value⟧);
        }
    }
    return best[⟦limit⟧];
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int limit;
    std::cin >> limit;
    std::vector<std::vector<int>> items(n, std::vector<int>(2));
    for (auto& row : items) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << pack(limit, items) << "\n";
}
