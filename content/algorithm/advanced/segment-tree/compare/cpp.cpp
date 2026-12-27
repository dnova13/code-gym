#include <iostream>
#include <vector>

class SumTree {
    int size = 1;
    std::vector<int> tree;

public:
    explicit SumTree(const std::vector<int>& a) {
        while (size < static_cast<int>(a.size())) size *= 2; // n 이상인 2의 거듭제곱
        tree.resize(2 * size);
        for (std::size_t i = 0; i < a.size(); i++) set(static_cast<int>(i), a[i]);
    }
    void set(int at, int value) {
        int i = at + size;
        tree[i] = value;
        for (i /= 2; i >= 1; i /= 2) tree[i] = tree[2 * i] + tree[2 * i + 1];
    }
    int sum(int from, int to) const { // 양 끝을 포함
        int total = 0;
        for (int l = from + size, r = to + size + 1; l < r; l /= 2, r /= 2) {
            if (l % 2 == 1) total += tree[l++];
            if (r % 2 == 1) total += tree[--r];
        }
        return total;
    }
};

std::vector<int> sums(const std::vector<int>& a) {
    SumTree tree(a);
    int before = tree.sum(1, 3);
    tree.set(1, 5);
    return {before, tree.sum(1, 3), tree.sum(0, 1)};
}

int main() {
    for (const auto& x : sums({3, 1, 4, 6})) std::cout << x << " ";
    std::cout << "\n";
}
