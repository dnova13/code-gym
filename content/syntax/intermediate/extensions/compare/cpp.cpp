#include <iostream>
#include <string>
#include <utility>

std::string shout(std::string text) { // 확장이 없어서 그냥 함수로 만든다
    for (char& c : text) c = static_cast<char>(std::toupper(static_cast<unsigned char>(c)));
    return text + "!";
}

template <typename F>
auto logged(std::string name, F f) {
    return [name = std::move(name), f = std::move(f)](auto&&... args) {
        std::cout << name << " 시작\n";
        auto result = f(std::forward<decltype(args)>(args)...); // 인자를 그대로 넘긴다
        std::cout << name << " 끝: " << result << "\n";
        return result;
    };
}

int main() {
    std::cout << shout("hi") << "\n";
    auto add = logged("더하기", [](int a, int b) { return a + b; });
    add(1, 2);
}
