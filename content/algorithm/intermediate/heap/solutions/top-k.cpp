#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

std::vector<int> top_k(const std::vector<int>& nums, int k) {
    // <solve> return {};
    std::priority_queue<int, std::vector<int>, ⟦std::greater<int>⟧> heap;
    for (int n : nums) {
        heap.push(n);
        if (static_cast<int>(heap.size()) > ⟦k⟧) heap.⟦pop⟧();
    }
    std::vector<int> result;
    for (; !heap.empty(); heap.pop()) result.push_back(heap.top());
    std::reverse(result.begin(), result.end());
    return result;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n, k;
    std::cin >> n >> k;
    std::vector<int> nums(n);
    for (int& x : nums) std::cin >> x;
    for (int x : top_k(nums, k)) std::cout << x << " ";
    std::cout << "\n";
}
