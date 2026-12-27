#include <iostream>
#include <map>
#include <optional>
#include <string>

struct User {
    std::string name;
    std::optional<std::string> city; // 없을 수도 있는 값
};

std::optional<User> find(int id) {
    static const std::map<int, User> users{{1, {"kim", "서울"}}, {2, {"lee", std::nullopt}}};
    auto it = users.find(id);
    if (it == users.end()) return std::nullopt;
    return it->second;
}

int main() {
    for (int id = 1; id <= 3; id++) {
        if (auto user = find(id)) { // 값이 있으면 참
            std::cout << user->name << " " << user->city.value_or("모름") << "\n";
        } else {
            std::cout << id << " 없는 사용자\n";
        }
    }
}
