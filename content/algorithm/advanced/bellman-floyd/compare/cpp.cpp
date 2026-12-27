#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

std::vector<int> distances(int n, const std::vector<std::vector<int>>& roads) {
    std::vector<int> dist(n, INT_MAX);
    dist[0] = 0;
    for (int round = 1; round < n; round++) { // 모든 길을 n-1번 되풀이해 본다
        for (const auto& road : roads) {
            int from = road[0], to = road[1];
            if (dist[from] != INT_MAX) dist[to] = std::min(dist[to], dist[from] + road[2]);
        }
    }
    return dist;
}

int main() {
    for (const auto& x : distances(4, {{2, 3, 1}, {1, 2, -2}, {0, 1, 4}, {0, 2, 3}})) std::cout << x << " ";
    std::cout << "\n";
}
