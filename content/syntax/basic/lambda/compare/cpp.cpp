#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    auto add = [](int a, int b) { return a + b; };
    std::cout << add(2, 3) << "\n";

    std::vector<int> nums{3, 1, 2};
    std::sort(nums.begin(), nums.end(), [](int a, int b) { return a > b; });

    int sum = 0;
    for (int n : nums) std::cout << n << " ";
    std::for_each(nums.begin(), nums.end(), [&sum](int n) { sum += n; });  // 참조로 잡기
    std::cout << sum << "\n";
}
