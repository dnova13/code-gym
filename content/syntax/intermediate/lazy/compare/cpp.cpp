#include <iostream>
#include <ranges>
#include <string>

const std::string& config() { // 함수 안의 static은 처음 부를 때 한 번만 만들어진다
    static const std::string value = [] {
        std::cout << "설정 읽기\n";
        return std::string("운영");
    }();
    return value;
}

int main() {
    std::cout << "시작\n";
    config();
    std::cout << config() << "\n";

    auto r = std::views::iota(1) // 1부터 끝없이
        | std::views::transform([](int n) { return n * 2; })
        | std::views::filter([](int n) { return n % 3 == 0; })
        | std::views::take(3);
    for (int n : r) std::cout << n << " ";
    std::cout << "\n";
}
