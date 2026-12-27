#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums{1, 3, 3, 3, 7};
    auto left = std::lower_bound(nums.begin(), nums.end(), 3);   // 3이 처음 나오는 곳
    auto right = std::upper_bound(nums.begin(), nums.end(), 3);  // 3이 끝난 다음
    std::cout << left - nums.begin() << " " << right - left << "\n";
    std::cout << std::binary_search(nums.begin(), nums.end(), 5) << "\n";
}
