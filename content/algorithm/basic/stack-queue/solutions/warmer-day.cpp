#include <iostream>
#include <vector>

std::vector<int> days_to_wait(const std::vector<int>& temps) {
    // <solve> return {};
    int n = static_cast<int>(temps.size());
    std::vector<int> wait(n), open; // open: 아직 답을 못 찾은 날의 번호
    for (int i = 0; i < n; i++) {
        while (!open.empty() && ⟦temps[open.back()] < temps[i]⟧) {
            wait[open.back()] = ⟦i - open.back()⟧;
            open.⟦pop_back()⟧;
        }
        open.push_back(⟦i⟧);
    }
    return wait;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> temps(n);
    for (auto& x : temps) std::cin >> x;
    for (const auto& x : days_to_wait(temps)) std::cout << x << " ";
    std::cout << "\n";
}
