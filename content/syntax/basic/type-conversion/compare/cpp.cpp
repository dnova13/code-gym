#include <iostream>
#include <stdexcept>
#include <string>

int main() {
    int n = std::stoi("42");              // 문자열 → 정수
    double d = static_cast<double>(n);    // 정수 → 실수
    int cut = static_cast<int>(3.9);      // 소수점 버림
    std::string s = std::to_string(n);    // 정수 → 문자열

    try {
        std::stoi("abc");
    } catch (const std::invalid_argument&) {
        std::cout << "변환 실패\n";
    }
    std::cout << n << " " << d << " " << cut << " " << s << "\n";
}
