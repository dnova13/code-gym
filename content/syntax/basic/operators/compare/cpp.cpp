#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>

int main() {
    std::cout << 7 / 2 << " " << 7 / 2.0 << " " << 7 % 3 << " " << -7 % 3 << "\n";
    std::cout << std::pow(2, 3) << "\n";

    std::vector<int> a{1, 2}, b{1, 2};
    std::cout << (a == b) << " " << (&a == &b) << "\n"; // 내용 비교, 주소 비교

    int n = 5;
    std::cout << (n % 2 == 0 ? "짝수" : "홀수") << "\n";
    std::cout << std::clamp(n, 0, 3) << " " << (5 & 3) << "\n"; // 범위 안으로 맞추기
}
