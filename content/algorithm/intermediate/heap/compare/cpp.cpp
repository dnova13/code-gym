#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int> maxHeap;   // 기본은 최댓값이 먼저
    for (int n : {5, 1, 3}) maxHeap.push(n);
    std::cout << maxHeap.top() << "\n";

    std::priority_queue<int, std::vector<int>, std::greater<>> minHeap;  // 최솟값이 먼저
    for (int n : {5, 1, 3}) minHeap.push(n);
    while (!minHeap.empty()) {
        std::cout << minHeap.top() << " ";
        minHeap.pop();                  // pop은 값을 돌려주지 않는다
    }
    std::cout << "\n";
}
