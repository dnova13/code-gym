#include <iostream>
#include <queue>
#include <vector>

std::vector<int> order(int n, const std::vector<std::vector<int>>& rules) {
    std::vector<std::vector<int>> waiting(n); // 그것을 기다리는 일들
    std::vector<int> left(n); // 앞에 남은 일의 수
    for (const auto& rule : rules) {
        waiting[rule[0]].push_back(rule[1]);
        left[rule[1]]++;
    }
    std::queue<int> queue;
    for (int i = 0; i < n; i++) if (left[i] == 0) queue.push(i);
    std::vector<int> order;
    while (!queue.empty()) {
        int at = queue.front();
        queue.pop();
        order.push_back(at);
        for (int next : waiting[at]) if (--left[next] == 0) queue.push(next);
    }
    return order; // n개보다 적으면 고리가 있다
}

int main() {
    for (const auto& x : order(4, {{0, 1}, {0, 2}, {1, 3}, {2, 3}})) std::cout << x << " ";
    std::cout << "\n";
}
