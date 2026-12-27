#include <iomanip>
#include <iostream>
#include <string>

int main() {
    std::cout << "한 줄에 " << "이어서" << "\n";
    std::cout << std::setw(5) << 42 << "|" << std::setw(5) << std::setfill('0') << 42 << "|"
              << std::fixed << std::setprecision(2) << 3.14159 << "\n";

    std::string line;
    if (std::getline(std::cin, line)) {
        std::cout << "읽은 줄: " << line << "\n";
    } else {
        std::cout << "(입력 없음)\n";
    }

    int n, count = 0;
    while (std::cin >> n) count++; // 읽지 못하면 거짓이 된다
    std::cout << count << "\n";
}
