#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("memo.txt"); // 새로 쓰기. 있던 내용은 지워진다
        out << "우유\n빵\n";
    } // 여기서 저절로 닫힌다
    {
        std::ofstream out("memo.txt", std::ios::app); // 뒤에 이어 쓰기
        out << "사과\n";
    }

    std::ifstream in("memo.txt");
    std::string line;
    while (std::getline(in, line)) std::cout << "- " << line << "\n";

    std::ifstream none("none.txt");
    std::cout << (none ? "있음" : "없음") << "\n"; // 에러 없이 거짓이 된다
    std::filesystem::remove("memo.txt");
}
