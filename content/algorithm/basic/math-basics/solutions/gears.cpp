#include <iostream>
#include <numeric>

long long meet_again(int a, int b) {
    // <solve> return -1;
    return static_cast<⟦long long⟧>(a / std::⟦gcd⟧(a, b)) * b; // std::lcm(a, b)는 결과가 int라 넘친다
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int a;
    std::cin >> a;
    int b;
    std::cin >> b;
    std::cout << meet_again(a, b) << "\n";
}
