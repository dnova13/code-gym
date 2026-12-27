#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

/* 하루 최대 limit쪽일 때 걸리는 날짜 */
int days_needed(const std::vector<int>& pages, int limit) {
    int days = 1, today = 0;
    for (int p : pages) {
        if (today + p > limit) {
            days++;
            today = 0;
        }
        today += p;
    }
    return days;
}

int smallest_limit(const std::vector<int>& pages, int d) {
    // <solve> return 0;
    int lo = ⟦*std::max_element(pages.begin(), pages.end())⟧;
    int hi = std::accumulate(pages.begin(), pages.end(), 0);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (⟦days_needed(pages, mid) <= d⟧) hi = mid;
        else lo = ⟦mid + 1⟧;
    }
    return lo;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n, d;
    std::cin >> n >> d;
    std::vector<int> pages(n);
    for (int& p : pages) std::cin >> p;
    std::cout << smallest_limit(pages, d) << "\n";
}
