#include <iostream>
#include <memory>
#include <string>
#include <utility>

struct Cat {
    std::string name;
    explicit Cat(std::string n) : name(std::move(n)) { std::cout << name << " 생성\n"; }
    ~Cat() { std::cout << name << " 소멸\n"; }
};

int main() {
    auto a = std::make_unique<Cat>("모카");
    auto b = std::move(a);                       // 소유권 넘기기
    std::cout << (a ? "있음" : "비었음") << "\n";

    auto s1 = std::make_shared<Cat>("라떼");
    {
        auto s2 = s1;                            // 함께 소유
        std::cout << "주인 수 " << s1.use_count() << "\n";
    }
    std::cout << "주인 수 " << s1.use_count() << "\n";
}   // 만든 순서의 반대로 소멸
