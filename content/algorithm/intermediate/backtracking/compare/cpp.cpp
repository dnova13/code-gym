#include <functional>
#include <iostream>
#include <string>
#include <vector>

std::vector<std::string> combinations(int n, int k) {
    std::vector<std::string> out;
    std::string picked;
    std::function<void(int)> pick = [&](int start) {
        if (static_cast<int>(picked.size()) == k) {
            out.push_back(picked);
            return;
        }
        for (int x = start; x <= n; x++) {
            picked += static_cast<char>('0' + x); // 넣기
            pick(x + 1); // 뒤에 있는 것만 후보로
            picked.pop_back(); // 되돌리기
        }
    };
    pick(1);
    return out;
}

int main() {
    for (const auto& x : combinations(4, 2)) std::cout << x << " ";
    std::cout << "\n";
}
