#include <iostream>
#include <vector>

int count_primes(int n) {
    // <solve> return -1;
    std::vector<bool> crossed(n + 1); // 소수가 아니라고 지운 수
    int count = 0;
    for (int p = 2; p <= n; p++) {
        if (⟦crossed[p]⟧) continue;
        ⟦count++⟧; // 여기까지 안 지워졌으면 소수다
        for (long long x = ⟦1LL * p * p⟧; x <= n; x ⟦+= p⟧) crossed[x] = true;
    }
    return count;
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::cout << count_primes(n) << "\n";
}
