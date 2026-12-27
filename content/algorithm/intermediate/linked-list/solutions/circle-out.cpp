#include <iostream>
#include <numeric>
#include <vector>

std::vector<int> circle_out(int n, int k) {
    // <solve> return {};
    std::vector<int> next(n), order; // next[i]: i번 사람의 바로 다음 사람
    for (int i = 0; i < n; i++) next[i] = ⟦(i + 1) % n⟧; // 마지막은 처음으로 이어진다
    int prev = n - 1;
    for (int i = 0; i < n; i++) {
        for (int step = 1; step < k; step++) prev = ⟦next[prev]⟧;
        int gone = next[prev];
        next[prev] = ⟦next[gone]⟧; // 건너뛰게 이으면 빠진다
        order.push_back(gone + 1);
    }
    return order;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int k;
    std::cin >> k;
    for (int x : circle_out(n, k)) std::cout << x << " ";
    std::cout << "\n";
}
