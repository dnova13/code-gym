#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

std::vector<int> answer_all(const std::vector<int>& a, const std::vector<std::vector<int>>& queries) {
    // <solve> return {};
    int n = a.size();
    std::vector<int> tree(2 * n), answers; // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
    std::copy(a.begin(), a.end(), tree.begin() + n);
    for (int i = n - 1; i > 0; i--) tree[i] = std::min(tree[2 * i], tree[2 * i + 1]);
    for (const auto& query : queries) {
        int x = query[1], y = query[2];
        if (query[0] == 1) {
            int i = ⟦n + x - 1⟧;
            tree[i] = y;
            while (⟦i > 1⟧) { // 위로 올라가며 다시 고른다
                i /= 2;
                tree[i] = ⟦std::min(tree[2 * i], tree[2 * i + 1])⟧;
            }
            continue;
        }
        int best = ⟦INT_MAX⟧;
        for (int l = n + x - 1, r = n + y; l < r; l /= 2, r /= 2) { // l은 넣고 r은 뺀 구간
            if (⟦l % 2 == 1⟧) best = std::min(best, tree[l++]);
            if (r % 2 == 1) best = std::min(best, tree[--r]);
        }
        answers.push_back(best);
    }
    return answers;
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
    std::vector<std::vector<int>> queries(q, std::vector<int>(3));
    for (auto& row : queries) {
        for (int& x : row) std::cin >> x;
    }
    for (int x : answer_all(a, queries)) std::cout << x << " ";
    std::cout << "\n";
}
