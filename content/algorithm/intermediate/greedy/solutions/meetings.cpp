#include <algorithm>
#include <iostream>
#include <vector>

int max_meetings(const std::vector<std::vector<int>>& rows) {
    // <solve> return -1;
    auto sorted = rows;
    std::sort(sorted.begin(), sorted.end(), [](const auto& a, const auto& b) { return ⟦a[1] < b[1]⟧; });
    int count = 0, free = 0; // free: 회의실이 비는 시각
    for (const auto& row : sorted) {
        if (⟦row[0] >= free⟧) {
            count++;
            free = ⟦row[1]⟧;
        }
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<std::vector<int>> rows(n, std::vector<int>(2));
    for (auto& row : rows) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << max_meetings(rows) << "\n";
}
