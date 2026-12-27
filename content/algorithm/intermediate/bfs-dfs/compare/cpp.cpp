#include <iostream>
#include <queue>
#include <vector>

std::vector<int> visit_order(int n, const std::vector<std::vector<int>>& edges) {
    std::vector<std::vector<int>> near(n); // 점마다 이웃 목록
    for (const auto& e : edges) {
        near[e[0]].push_back(e[1]);
        near[e[1]].push_back(e[0]);
    }
    std::vector<bool> seen(n);
    std::queue<int> queue;
    std::vector<int> order;
    queue.push(0);
    seen[0] = true;
    while (!queue.empty()) {
        int at = queue.front();
        queue.pop();
        order.push_back(at);
        for (int to : near[at]) {
            if (seen[to]) continue;
            seen[to] = true; // 넣을 때 표시한다
            queue.push(to);
        }
    }
    return order;
}

int main() {
    for (const auto& x : visit_order(5, {{0, 1}, {0, 2}, {1, 3}, {2, 4}})) std::cout << x << " ";
    std::cout << "\n";
}
