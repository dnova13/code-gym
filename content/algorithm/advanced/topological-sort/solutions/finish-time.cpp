#include <algorithm>
#include <iostream>
#include <queue>
#include <vector>

int finish_time(const std::vector<int>& time, const std::vector<std::vector<int>>& rules) {
    // <solve> return -1;
    int n = time.size(), answer = 0;
    std::vector<std::vector<int>> after(n + 1);
    std::vector<int> left(n + 1), start(n + 1); // 안 끝난 앞일의 수, 시작할 수 있는 가장 이른 때
    for (const auto& r : rules) {
        after[r[0]].push_back(r[1]);
        left[r[1]]++;
    }
    std::queue<int> ready;
    for (int i = 1; i <= n; i++) {
        if (⟦left[i] == 0⟧) ready.push(i);
    }
    while (!ready.empty()) {
        int now = ready.front();
        ready.pop();
        int end = ⟦start[now] + time[now - 1]⟧;
        answer = std::max(answer, end);
        for (int next : after[now]) {
            start[next] = ⟦std::max(start[next], end)⟧; // 가장 늦게 끝나는 앞일을 기다린다
            if (⟦--left[next] == 0⟧) ready.push(next);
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
    std::vector<int> time(n);
    for (auto& x : time) std::cin >> x;
    std::vector<std::vector<int>> rules(m, std::vector<int>(2));
    for (auto& row : rules) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << finish_time(time, rules) << "\n";
}
