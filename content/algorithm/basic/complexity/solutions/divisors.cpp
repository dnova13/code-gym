#include <iostream>

int count_divisors(long long x) {
    // <solve> return -1;
    int count = 0;
    for (long long d = 1; ⟦d * d <= x⟧; d++) {
        if (x % d == 0) {
            count += ⟦d * d == x⟧ ? 1 : ⟦2⟧;
        }
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    long long x;
    std::cin >> x;
    std::cout << count_divisors(x) << "\n";
}
