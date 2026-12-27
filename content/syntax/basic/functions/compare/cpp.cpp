#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; } // 타입이 다르면 이름이 같아도 된다

std::string greet(const std::string& name, const std::string& prefix = "안녕") {
    return prefix + ", " + name;
}

void increase(int& n) { n++; } // 참조로 받으면 원래 값이 바뀐다

std::pair<int, int> min_max(const std::vector<int>& nums) {
    auto [low, high] = std::minmax_element(nums.begin(), nums.end());
    return {*low, *high};
}

int main() {
    std::cout << add(2, 3) << " " << add(0.5, 1.0) << " " << greet("kim") << "\n";
    int count = 1;
    increase(count);
    auto [low, high] = min_max({3, 1, 2});
    std::cout << count << " " << low << " " << high << "\n";
}
