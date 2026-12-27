#include <iostream>
#include <vector>

int min_semesters(int n, const std::vector<std::vector<int>>& rules) {
    // <solve> return -1;
    std::vector<std::vector<int>> waiting(n);
    std::vector<int> left(n); // 앞에 남은 과목 수
    for (const auto& rule : rules) {
        waiting[rule[0]].push_back(⟦rule[1]⟧);
        left[⟦rule[1]⟧]++;
    }
    std::vector<int> now; // 이번 학기에 듣는 과목
    for (int i = 0; i < n; i++) if (⟦left[i] == 0⟧) now.push_back(i);
    int count = 0, done = 0;
    while (!now.empty()) {
        count++;
        done += static_cast<int>(⟦now.size()⟧);
        std::vector<int> next;
        for (int at : now) {
            for (int b : waiting[at]) if (⟦--left[b] == 0⟧) next.push_back(b);
        }
        now = ⟦next⟧;
    }
    return ⟦done == n⟧ ? count : -1;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int m;
    std::cin >> m;
    std::vector<std::vector<int>> rules(m, std::vector<int>(2));
    for (auto& row : rules) {
        for (int& x : row) std::cin >> x;
    }
    std::cout << min_semesters(n, rules) << "\n";
}
