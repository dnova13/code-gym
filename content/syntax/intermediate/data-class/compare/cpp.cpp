#include <compare>
#include <iostream>
#include <set>
#include <string>

struct User {
    std::string name;
    int age = 0;
    auto operator<=>(const User&) const = default; // ==, <, > 를 모두 만들어 준다 (C++20)
};

std::ostream& operator<<(std::ostream& out, const User& u) {
    return out << u.name << "(" << u.age << ")";
}

int main() {
    User a{.name = "kim", .age = 20};
    std::cout << a << " " << (a == User{"kim", 20}) << "\n";

    User b = a; // 통째로 복사
    b.age = 21;
    std::cout << a << " " << b << " " << (a < b) << "\n";

    auto [name, age] = a; // 분해 (순서대로)
    std::cout << name << " " << age << "\n";
    std::cout << std::set<User>{a, b, a}.size() << "\n";
}
