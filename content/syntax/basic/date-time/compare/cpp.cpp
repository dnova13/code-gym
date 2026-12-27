#include <chrono>
#include <format>
#include <iostream>

int main() {
    using namespace std::chrono;
    year_month_day day = 2026y / January / 30;
    sys_days later = sys_days{day} + days{3}; // 날을 더하려면 sys_days로 바꾼다
    std::cout << std::format("{:%Y-%m-%d}", later) << "\n";
    std::cout << std::format("{:%A}", sys_days{day}) << "\n";

    auto next = day + months{1};
    std::cout << next.ok() << "\n"; // 2월 30일은 없는 날짜라 0

    auto end = sys_days{2026y / March / 1};
    std::cout << (end - sys_days{day}).count() << "\n"; // 빼면 기간이 나온다
    std::cout << duration_cast<minutes>(hours{1} + 30min).count() << "\n";
}
