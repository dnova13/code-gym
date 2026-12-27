#include <functional>
#include <iostream>
#include <queue>
#include <vector>

long merge_cost(const std::vector<long>& sizes) {
    // <solve> return -1;
    std::priority_queue<long, std::vector<long>, std::greater<long>> heap(sizes.begin(), sizes.end());
    long cost = 0;
    while (heap.size() > ⟦1⟧) {
        long a = heap.top();
        heap.pop();
        long b = heap.top();
        heap.pop();
        cost += a + b;
        ⟦heap.push(a + b)⟧;
    }
    return cost;
    // <end>
}

int main() {
    int n;
    std::cin >> n;
    std::vector<long> sizes(n);
    for (long& s : sizes) std::cin >> s;
    std::cout << merge_cost(sizes) << "\n";
}
