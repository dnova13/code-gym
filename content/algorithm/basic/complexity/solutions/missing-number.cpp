#include <iostream>
#include <numeric>
#include <vector>

int missing_number(const std::vector<int>& a) {
    // <solve> return -1;
    long long last = static_cast<long long>(a.size()) + 1;
    long long sum = ⟦last * (last + 1) / 2⟧; // 1부터 last까지의 합. int로는 넘친다
    return static_cast<int>(sum - std::⟦accumulate⟧(a.begin(), a.end(), 0LL));
    // <end>
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    for (auto& x : a) std::cin >> x;
    std::cout << missing_number(a) << "\n";
}
