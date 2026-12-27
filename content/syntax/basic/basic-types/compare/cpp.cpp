#include <cstdint>
#include <iostream>
#include <limits>
#include <string>

int main() {
    int i = 2'000'000'000;            // 보통 32비트
    std::int64_t big = 9'000'000'000; // 정확히 64비트
    double d = 0.1 + 0.2;
    bool ok = i > 0;
    char ch = 'A';
    std::string s = "hello";

    std::cout << std::boolalpha;      // 참/거짓을 글자로 출력
    std::cout << i << " " << big << " " << ok << " " << ch << " " << s << "\n";
    std::cout << (d == 0.3) << "\n";  // 실수는 오차가 있다: false
    std::cout << std::numeric_limits<int>::max() << "\n";
}
