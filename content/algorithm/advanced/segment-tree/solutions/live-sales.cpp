#include <iostream>
#include <vector>

std::vector<int> live_sales(const std::vector<int>& a, const std::vector<std::vector<int>>& events) {
    // <solve> return {};
    int size = 1;
    while (size < static_cast<int>(a.size())) size *= 2;
    std::vector<int> tree(2 * size);
    for (std::size_t i = 0; i < a.size(); i++) tree[⟦size + i⟧] = a[i];
    for (int i = size - 1; i >= 1; i--) tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧;
    std::vector<int> out;
    for (const auto& event : events) {
        int x = event[1], y = event[2];
        if (event[0] == 1) {
            int i = size + x;
            tree[i] = y;
            while (i > 1) { // 위로 올라가며 고친다
                i = ⟦i / 2⟧;
                tree[i] = tree[2 * i] + tree[2 * i + 1];
            }
        } else {
            int sum = 0;
            for (int l = size + x, r = ⟦size + y + 1⟧; l < r; l /= 2, r /= 2) {
                if (⟦l % 2 == 1⟧) sum += tree[l++];
                if (r % 2 == 1) sum += tree[⟦--r⟧];
            }
            out.push_back(sum);
        }
    }
    return out;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int q;
    std::cin >> q;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::vector<std::vector<int>> events(q, std::vector<int>(3));
    for (auto& row : events) {
        for (int& x : row) std::cin >> x;
    }
    for (const auto& x : live_sales(a, events)) std::cout << x << "\n";
}
