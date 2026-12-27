#include <iostream>
#include <vector>

int find(const std::vector<int>& nums, int target) {
    // <solve> return -1;
    int lo = 0, hi = static_cast<int>(nums.size()) - 1;
    while (⟦lo <= hi⟧) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = ⟦mid + 1⟧;
        else hi = ⟦mid - 1⟧;
    }
    return -1;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n, q, target;
    std::cin >> n >> q;
    std::vector<int> nums(n);
    for (int& x : nums) std::cin >> x;
    while (q-- > 0 && std::cin >> target) std::cout << find(nums, target) << "\n";
}
