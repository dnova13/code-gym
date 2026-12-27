#include <iostream>
#include <vector>

std::vector<int> sort_scores(const std::vector<int>& a) {
    // <solve> return {};
    std::vector<int> count(⟦101⟧); // count[점수]: 그 점수가 몇 번 나왔나
    for (int x : a) ⟦count[x]++⟧;
    std::vector<int> sorted;
    for (int score = 0; score <= 100; score++) {
        sorted.⟦insert⟧(sorted.end(), ⟦count[score]⟧, score); // 끝에 여러 번 넣는다
    }
    return sorted;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    for (int x : sort_scores(a)) std::cout << x << " ";
    std::cout << "\n";
}
