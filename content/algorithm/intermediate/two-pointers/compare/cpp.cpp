#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int max_window(const std::vector<int>& a, int k) {
    int sum = std::accumulate(a.begin(), a.begin() + k, 0);
    int best = sum;
    for (int r = k; r < static_cast<int>(a.size()); r++) {
        sum += a[r] - a[r - k]; // 새 값을 넣고 맨 왼쪽을 뺀다
        best = std::max(best, sum);
    }
    return best;
}

int main() {
    std::cout << max_window({1, 5, 2, 7, 3}, 2) << "\n";
}
