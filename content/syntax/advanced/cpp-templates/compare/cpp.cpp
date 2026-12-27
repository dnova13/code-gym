#include <array>
#include <concepts>
#include <iostream>
#include <string>
#include <vector>

template <typename T>
concept Number = std::integral<T> || std::floating_point<T>;

template <Number T>
T sum(const std::vector<T>& v) { // 숫자만 받는다
    T total{};
    for (T x : v) total += x;
    return total;
}

template <typename... Args>
void print(const Args&... args) { // 몇 개든 받는다
    ((std::cout << args << " "), ...);
    std::cout << "(" << sizeof...(args) << "개)\n";
}

template <typename T>
std::string describe(const T& value) {
    if constexpr (Number<T>) return "숫자 " + std::to_string(value); // 글자면 컴파일하지 않는다
    else if constexpr (requires { value.size(); }) return "크기 " + std::to_string(value.size());
    else return "모름";
}

template <typename T, std::size_t N> // 값도 받을 수 있다
constexpr std::size_t length(const std::array<T, N>&) { return N; }

constexpr int factorial(int n) { return n <= 1 ? 1 : n * factorial(n - 1); }
static_assert(factorial(5) == 120); // 컴파일할 때 확인한다

int main() {
    std::cout << sum(std::vector{1, 2, 3}) << " " << sum(std::vector{0.5, 1.5}) << "\n";
    print(1, "둘", 3.5);
    std::cout << describe(3) << ", " << describe(std::string("abc")) << ", " << describe(nullptr) << "\n";
    std::cout << length(std::array<int, 4>{}) << "\n";
}
