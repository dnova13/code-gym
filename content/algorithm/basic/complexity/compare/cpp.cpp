#include <iostream>

bool is_prime(int x) {
    if (x < 2) return false;
    for (int d = 2; static_cast<long long>(d) * d <= x; d++) { // √x까지만 보면 된다
        if (x % d == 0) return false;
    }
    return true;
}

int main() {
    std::cout << (is_prime(97) ? "yes" : "no") << "\n";
    std::cout << (is_prime(91) ? "yes" : "no") << "\n";
}
