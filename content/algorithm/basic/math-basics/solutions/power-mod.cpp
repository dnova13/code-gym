#include <iostream>

int power_mod(int a, int b, int m) {
    // <solve> return -1;
    long long result = ⟦1 % m⟧, base = a % m;
    for (; b > 0; ⟦b /= 2⟧) {
        if (⟦b % 2 == 1⟧) result = result * base % m; // 홀수면 하나를 꺼내 곱한다
        base = ⟦base * base % m⟧; // 밑을 제곱하면 지수가 반이 된다
    }
    return static_cast<int>(result);
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int a;
    std::cin >> a;
    int b;
    std::cin >> b;
    int m;
    std::cin >> m;
    std::cout << power_mod(a, b, m) << "\n";
}
