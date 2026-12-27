#include <array>
#include <iostream>
#include <string>

constexpr int kMaxRetry = 3; // 컴파일할 때 정해지는 상수

int main() {
    const std::string name = "kim"; // 다시 대입할 수 없다
    int count{0};                   // 중괄호 초기화
    count += 1;

    auto price = 9.5;               // 타입 추론: double
    std::array<int, kMaxRetry> slots{1, 2, 3};

    std::cout << name << " " << count << " " << price << " " << slots.size() << "\n";
}
