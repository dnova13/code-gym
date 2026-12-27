#include <iostream>
#include <vector>

/* target 이상이 처음 나오는 위치 */
int lower_index(const std::vector<int>& nums, int target) {
    // <solve> return 0;
    int lo = 0, hi = static_cast<int>(nums.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (⟦nums[mid] < target⟧) lo = mid + 1;
        else hi = ⟦mid⟧;
    }
    return lo;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n, q, x;
    std::cin >> n >> q;
    std::vector<int> nums(n);
    for (int& v : nums) std::cin >> v;
    while (q-- > 0 && std::cin >> x) {
        std::cout << lower_index(nums, ⟦x + 1⟧) - lower_index(nums, x) << "\n";
    }
}
