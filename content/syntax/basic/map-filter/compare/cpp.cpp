#include <algorithm>
#include <iostream>
#include <numeric>
#include <ranges>
#include <string>
#include <vector>

struct User {
    std::string name;
    int age;
};

int main() {
    std::vector<User> users{{"kim", 20}, {"lee", 15}, {"park", 32}};

    auto adults = users | std::views::filter([](const User& u) { return u.age >= 19; })
                        | std::views::transform([](const User& u) { return u.name; });
    for (const auto& name : adults) std::cout << name << " "; // 볼 때 계산한다
    std::cout << "\n";

    std::cout << std::accumulate(users.begin(), users.end(), 0,
                                 [](int sum, const User& u) { return sum + u.age; }) << "\n";
    std::cout << std::ranges::max(users, {}, &User::age).name << "\n";
    std::cout << std::ranges::any_of(users, [](const User& u) { return u.age > 30; }) << "\n";

    std::vector<int> doubled; // 예전 방식: 결과를 담을 곳에 채운다
    std::ranges::transform(users, std::back_inserter(doubled), [](const User& u) { return u.age * 2; });
    std::cout << doubled[0] << "\n";
}
