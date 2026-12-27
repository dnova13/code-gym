#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    for (int i = 0; i < 3; i++) std::cout << i << " ";
    for (int i = 3; i >= 1; i--) std::cout << i << " ";
    std::cout << "\n";

    std::vector<int> nums{1, 2, 3};
    for (auto& n : nums) n *= 10;                    // &가 있어야 원래 값이 바뀐다
    for (const auto& n : nums) std::cout << n << " ";
    std::cout << "\n";

    std::map<std::string, int> ages{{"kim", 20}, {"lee", 30}};
    for (const auto& [name, age] : ages) std::cout << name << "=" << age << "\n";

    int n = 10;
    while (n > 1) n /= 2;
    std::cout << n << "\n";
}
