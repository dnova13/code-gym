#include <iostream>
#include <string>
#include <variant>

enum class Level { Low = 1, High = 10 }; // 정수로 저절로 바뀌지 않는다

struct Circle { int r; };
struct Rect { int w, h; };
using Shape = std::variant<Circle, Rect>; // 둘 중 하나

template <class... Ts>
struct overloaded : Ts... { using Ts::operator()...; }; // 람다 여러 개를 하나로 묶는 관용구

int area(const Shape& s) {
    return std::visit(overloaded{ // 빠뜨리면 컴파일 에러
        [](const Circle& c) { return 3 * c.r * c.r; },
        [](const Rect& r) { return r.w * r.h; },
    }, s);
}

int main() {
    std::cout << static_cast<int>(Level::High) << "\n";
    std::cout << area(Circle{2}) << " " << area(Rect{3, 4}) << "\n";

    Shape s = Rect{1, 2};
    if (const Rect* r = std::get_if<Rect>(&s)) std::cout << r->w << " " << s.index() << "\n";
}
