#include <iostream>
#include <vector>

std::vector<int> prime_factors(int n) {
    std::vector<int> factors;
    for (int p = 2; p * p <= n; p++) { // √n까지만 본다
        while (n % p == 0) { // 나누어떨어지는 동안 계속 나눈다
            factors.push_back(p);
            n /= p;
        }
    }
    if (n > 1) factors.push_back(n); // 남은 수도 소수다
    return factors;
}

int main() {
    int n = 360;
    for (int x : prime_factors(n)) std::cout << x << " ";
    std::cout << "\n";
}
