#include <iostream>

int count_splits(int n, int k) {
    // <solve> return -1;
    if (n == 0) return ⟦1⟧; // 딱 맞게 나눴다
    if (⟦n < 0 || k == 0⟧) return 0; // 넘쳤거나 쓸 수 있는 크기가 없다
    return ⟦count_splits(n - k, k)⟧ // k개짜리 무더기를 하나 만든다
         + ⟦count_splits(n, k - 1)⟧; // k개짜리는 이제 안 만든다
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    int k;
    std::cin >> k;
    std::cout << count_splits(n, k) << "\n";
}
