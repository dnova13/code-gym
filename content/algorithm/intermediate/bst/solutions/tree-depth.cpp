#include <algorithm>
#include <array>
#include <iostream>
#include <vector>

int tree_depth(const std::vector<int>& a) {
    // <solve> return -1;
    std::vector<std::array<int, 2>> child(a.size()); // child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
    int deepest = 1;
    for (size_t i = 1; i < a.size(); i++) {
        int at = 0, depth = 2; // 맨 위는 늘 처음 넣은 값
        while (true) {
            int side = ⟦a[i] > a[at]⟧; // 0은 왼쪽, 1은 오른쪽
            if (child[at][side] == ⟦0⟧) {
                child[at][side] = ⟦i⟧; // 빈자리를 만났다
                break;
            }
            at = ⟦child[at][side]⟧;
            depth++;
        }
        deepest = std::max(deepest, depth);
    }
    return deepest;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << tree_depth(a) << "\n";
}
