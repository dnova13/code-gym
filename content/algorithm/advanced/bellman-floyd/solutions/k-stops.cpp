#include <algorithm>
#include <iostream>
#include <vector>

int cheapest_flight(int n, int k, const std::vector<std::vector<int>>& flights) {
    // <solve> return -1;
    const int far = 1'000'000'000;
    std::vector<int> dist(n + 1, far);
    dist[1] = 0;
    for (int round = 0; round <= ⟦k⟧; round++) { // 갈아타기 k번이면 비행기는 k+1번
        const auto before = ⟦dist⟧; // 지난 바퀴의 값을 따로 둔다
        for (const auto& f : flights) {
            dist[f[1]] = std::min(dist[f[1]], ⟦before[f[0]] + f[2]⟧);
        }
    }
    return dist[n] >= far ? -1 : dist[n];
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    int k;
    std::cin >> k;
    std::vector<std::vector<int>> flights(m, std::vector<int>(3));
    for (auto& row : flights) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << cheapest_flight(n, k, flights) << "\n";
}
