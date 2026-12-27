#include <algorithm>
#include <iostream>
#include <unordered_set>
#include <vector>

int longest_streak(const std::vector<int>& days) {
    // <solve> return -1;
    const std::unordered_set<int> set(⟦days.begin(), days.end()⟧);
    int best = 0;
    for (int day : set) {
        if (set.count(⟦day - 1⟧)) continue; // 시작하는 날에서만 센다
        int end = day;
        while (set.count(⟦end + 1⟧)) end++;
        best = std::max(best, end - day + 1);
    }
    return best;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> days(n);
    for (auto& x : days) std::cin >> x;
    std::cout << longest_streak(days) << "\n";
}
