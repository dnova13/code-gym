#include <iostream>
#include <regex>
#include <string>

int main() {
    std::string text = "사과 3개, 배 12개";
    const std::regex number(R"(\d+)"); // R"( )" 안에서는 \를 한 번만 적는다

    std::cout << std::regex_search(text, number) << "\n"; // 일부라도 있나
    std::cout << std::regex_match("12", number) << "\n";  // 전체가 맞나
    for (std::sregex_iterator it(text.begin(), text.end(), number), end; it != end; ++it) {
        std::cout << it->str() << " ";
    }
    std::cout << "\n" << std::regex_replace(text, number, "N") << "\n";

    std::smatch m;
    if (std::regex_search(text, m, std::regex(R"((\S+) (\d+)개)"))) {
        std::cout << m[1] << "=" << m[2] << "\n"; // 0번은 전체, 1번부터 묶음
    }
}
