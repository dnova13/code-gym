#include <iostream>

int power(int base, int exp) {
    if (exp == 0) return 1; // 멈추는 조건
    int half = power(base, exp / 2); // 절반으로 줄인다
    return exp % 2 == 0 ? half * half : half * half * base;
}

int main() {
    std::cout << power(3, 13) << "\n";
}
