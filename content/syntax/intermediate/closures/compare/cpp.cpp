#include <functional>
#include <iostream>
#include <vector>

auto discount(int percent) {
    return [percent](int price) { return price * (100 - percent) / 100; }; // 값을 복사해 기억한다
}

std::function<int()> counter() {
    return [count = 0]() mutable { return ++count; }; // 안에 변수를 만들어 둔다
}

int main() {
    auto sale = discount(10);
    std::cout << sale(1000) << " " << sale(500) << "\n";

    auto a = counter(), b = counter();
    a();
    int second = a();
    std::cout << second << " " << b() << "\n";

    int n = 1;
    auto by_value = [n] { return n; };
    auto by_ref = [&n] { return n; };
    n = 100;
    std::cout << by_value() << " " << by_ref() << "\n"; // 1 100

    int sum = 0;
    for (int x : {1, 2, 3}) [&sum, x] { sum += x; }();
    std::cout << sum << "\n";
}
