#include <iostream>
#include <vector>

std::vector<int> coins(int amount, const std::vector<int>& unit) {
    std::vector<int> picked;
    for (int u : unit) { // 큰 것부터
        for (; amount >= u; amount -= u) picked.push_back(u);
    }
    return picked;
}

int main() {
    for (const auto& x : coins(780, {500, 100, 50, 10})) std::cout << x << " ";
    std::cout << "\n";
}
