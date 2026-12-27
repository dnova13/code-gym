#include <iostream>
#include <vector>

std::vector<int> take_seats(int n, const std::vector<int>& ks) {
    // <solve> return {};
    int size = 1;
    while (size < n) size *= 2;
    std::vector<int> empty(2 * size); // 칸마다 그 아래의 빈자리 수
    for (int i = 0; i < n; i++) empty[size + i] = 1;
    for (int i = size - 1; i >= 1; i--) empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧;
    std::vector<int> seats;
    for (int k : ks) {
        int at = 1;
        ⟦empty[at]--⟧;
        while (⟦at < size⟧) {
            at *= 2; // 왼쪽 아래로
            if (⟦empty[at] < k⟧) {
                k -= ⟦empty[at]⟧;
                at++; // 오른쪽으로
            }
            empty[at]--;
        }
        seats.push_back(⟦at - size + 1⟧);
    }
    return seats;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<int> ks(q);
    for (auto& x : ks) std::cin >> x;
    for (const auto& x : take_seats(n, ks)) std::cout << x << "\n";
}
