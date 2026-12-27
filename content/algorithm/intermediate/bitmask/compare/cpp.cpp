#include <iostream>
#include <vector>

int subset_sum(const std::vector<int>& a, int target) {
    int n = static_cast<int>(a.size()), count = 0;
    for (int mask = 0; mask < 1 << n; mask++) { // 모든 부분집합
        int sum = 0;
        for (int i = 0; i < n; i++) if (mask >> i & 1) sum += a[i];
        if (sum == target) count++;
    }
    return count;
}

int main() {
    std::cout << subset_sum({3, 1, 4, 2}, 5) << "\n";
}
