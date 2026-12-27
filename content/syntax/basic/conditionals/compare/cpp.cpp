#include <iostream>
#include <map>
#include <string>

enum class Day { Weekday, Saturday, Sunday };

std::string kind(Day day) {
    switch (day) {
        case Day::Saturday:
        case Day::Sunday:
            return "주말";
        case Day::Weekday:
            return "평일";
    }
    return "모름";
}

int main() {
    std::cout << kind(Day::Sunday) << "\n";

    std::map<std::string, int> stock{{"apple", 3}};
    // 조건 앞에서 변수를 만들면 if 안에서만 쓸 수 있다 (C++17)
    if (auto it = stock.find("apple"); it != stock.end()) {
        std::cout << it->second << "\n";
    }
}
