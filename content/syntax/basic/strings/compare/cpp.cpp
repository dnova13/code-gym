#include <algorithm>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::istringstream stream("apple,banana,kiwi");
    for (std::string part; std::getline(stream, part, ',');) {
        std::cout << part << " " << part.size() << "\n";
    }

    std::string name = "kim";
    std::cout << name.substr(0, 2) << " " << (name == "kim") << "\n"; // ==로 내용 비교
    std::cout << std::fixed << std::setprecision(2) << 3.14159 << "\n";

    std::string word = "banana";
    if (word.find("nan") != std::string::npos) std::cout << "찾음\n";
    std::reverse(word.begin(), word.end());
    std::cout << word << "\n";
}
