#include <functional>
#include <iostream>
#include <numeric>
#include <vector>

std::vector<int> groups_after(int n, const std::vector<std::vector<int>>& bridges) {
    // <solve> return {};
    std::vector<int> parent(n + 1), answer(bridges.size());
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) { // 무리의 대표. 지나간 길을 줄여 둔다
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    };
    int groups = ⟦n⟧; // 다리가 모두 끊긴 마지막 모습에서 시작한다
    for (int i = ⟦static_cast<int>(bridges.size()) - 1⟧; i >= 0; i--) {
        answer[i] = ⟦groups⟧; // i번까지 끊긴 모습
        int a = find(bridges[i][0]), b = find(bridges[i][1]);
        if (⟦a != b⟧) { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
            parent[a] = ⟦b⟧;
            groups--;
        }
    }
    return answer;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> bridges(m, std::vector<int>(2));
    for (auto& row : bridges) {
        for (int& x : row) std::cin >> x;
    }
    for (int x : groups_after(n, bridges)) std::cout << x << " ";
    std::cout << "\n";
}
