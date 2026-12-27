#include <iostream>
#include <unordered_set>
#include <vector>

int first_repeat(const std::vector<int>& a) {
    std::unordered_set<int> seen;
    for (int x : a) {
        if (!seen.insert(x).second) return x; // second: 새로 들어갔는지
    }
    return -1;
}

int main() {
    std::cout << first_repeat({3, 8, 5, 8, 3}) << "\n";
    std::cout << first_repeat({1, 2, 3}) << "\n";
}
